/**
 * @file    compose.ts
 * @module  BackgroundWorker
 * @fix     DEF-PLT-001
 *
 * In plain words: builds the outbox processor and the two jobs it hands entries to. Claiming runs on the jobs connection,
 * which sees every tenant's outbox; the work of one entry runs inside that entry's tenant.
 */
import { CertificateConfig } from '../../../../config/certificate.js';
import { JobsConfig } from '../../../../config/jobs.js';
import type { LocalSettings } from '../../../../config/local.js';
import { LOCAL_LOOK } from '../../../../config/local.js';
import { OneTimeCodeConfig } from '../../../../config/one-time-code.js';
import type { SettingsSource } from '../../../../config/security.js';
import {
  CertificateDesignReader, CertificateRenderer, CheckLinkService, DatabaseCertificateFileRepository, DatabaseCertificateRepository,
} from '@libs/certificates';
import { PlainDataReader, openData } from '@libs/core';
import type { AppResources } from '@libs/core';
import { DatabaseOutboxEntryRepository } from '@libs/database';
import type { createDatabase } from '@libs/database';
import { DatabaseOneTimeCodeRepository } from '@libs/identity';
import { ChecksumGuard, FieldCipher } from '@libs/infrastructure';
import { localStandIn } from '@libs/local-stand-ins';
import { OutboxDispatcher, RetryPolicy, SmsSendJob, SmsTemplate } from '@libs/messaging';
import { MaskedLogger, SecurityEventEmitter } from '@libs/observability';
import { CertificateRenderProcessor } from '../processors/certificate-render.processor.js';
import { OutboxProcessor } from '../processors/outbox.processor.js';

export interface WorkerSettings {
  readonly appEnv: string;
  readonly env: SettingsSource;
  readonly publicBaseUrl: string;
  readonly local?: LocalSettings;
}

export function composeWorker(settings: WorkerSettings, resources: AppResources, jobsDatabase: ReturnType<typeof createDatabase>) {
  const { appEnv, env, local } = settings;
  const standInSettings = local && { keySeed: local.keySeed, smsFile: local.smsFile, tenantIds: [local.tenantId] };
  const standIn = <K extends Parameters<typeof localStandIn>[1]>(name: K) => localStandIn(appEnv, name, standInSettings);
  const logger = new MaskedLogger();
  const events = new SecurityEventEmitter(logger);
  const keys = standIn('KeyServicePort');
  const { context, tenants } = openData(resources, keys);
  const jobs = new JobsConfig(env).values();
  const dispatcher = new OutboxDispatcher();

  // ---- text messages
  const messages = standIn('TextMessagePort');
  const otp = new OneTimeCodeConfig(env).values();
  new SmsSendJob({
    cipher: new FieldCipher(keys), template: new SmsTemplate(), port: messages, codes: new DatabaseOneTimeCodeRepository(tenants), events, logger,
    settings: { programmeName: LOCAL_LOOK.programmeName, lifeMinutes: Math.floor(otp.lifeSeconds / 60) },
  }).register(dispatcher);

  // ---- certificate files
  const certificate = new CertificateConfig(env).defaults();
  const render = new CertificateRenderProcessor({
    reader: new PlainDataReader(), certificates: new DatabaseCertificateRepository(tenants), files: new DatabaseCertificateFileRepository(tenants),
    design: new CertificateDesignReader(standIn('TenantDesignPort')),
    renderer: new CertificateRenderer(standIn('PdfRenderPort'), new CheckLinkService(), settings.publicBaseUrl),
    store: standIn('CertificateStore'), checksum: new ChecksumGuard(), events, settings: certificate, tenant: context,
    sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  });
  dispatcher.register('certificate.render', async (body, { tenantId }) => {
    await render.handle({ tenantId: tenantId as string, body });
  });

  // every handler works inside the tenant of its entry, never across tenants
  const scoped = {
    dispatch: (entry: Parameters<OutboxDispatcher['dispatch']>[0]) => context.run({ tenantId: entry.tenant_id as string }, () => dispatcher.dispatch(entry)),
    deadLetter: (entry: Parameters<OutboxDispatcher['deadLetter']>[0]) => context.run({ tenantId: entry.tenant_id as string }, () => dispatcher.deadLetter(entry)),
  };
  const processor = new OutboxProcessor({
    repository: new DatabaseOutboxEntryRepository(tenants, jobsDatabase), dispatcher: scoped,
    retry: new RetryPolicy({ maxAttempts: jobs.outboxMaxAttempts, baseDelayMs: jobs.outboxBaseDelayMs, maxDelayMs: jobs.outboxMaxDelayMs }),
    events, batchSize: jobs.outboxBatchSize, leaseSeconds: jobs.outboxLeaseSeconds,
  });
  const messaging = messages as unknown as { seed(state: object): void };
  if (local) messaging.seed({ tenantId: local.tenantId, configured: true });

  return { processor, pollMs: jobs.outboxPollMs, logger };
}
