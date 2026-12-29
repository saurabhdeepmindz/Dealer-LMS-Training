/**
 * @file    compose.ts
 * @module  SchedulerJob
 * @fix     DEF-PLT-001, DEF-PLT-013
 *
 * In plain words: builds the scheduled jobs. Each one takes the list of tenants and does its work one tenant at a time,
 * inside that tenant. The removal of old sessions, codes and
 * unfinished registrations covers every tenant at once, on the jobs connection.
 */
import { CustomerSessionConfig } from '../../../../config/customer-session.js';
import { JobsConfig } from '../../../../config/jobs.js';
import type { LocalSettings } from '../../../../config/local.js';
import type { SecurityConfig, SettingsSource } from '../../../../config/security.js';
import { AuditChainVerifier } from '@libs/audit';
import { SessionEnd, openData } from '@libs/core';
import type { AppResources } from '@libs/core';
import type { createDatabase } from '@libs/database';
import { DatabaseRegistrationCleanupRepository, DatabaseSessionRepository, IdleSessionPolicy, SessionSettingsProvider } from '@libs/identity';
import { DatabaseProgressRepository, RetentionPolicy } from '@libs/learning';
import { localStandIn } from '@libs/local-stand-ins';
import { MaskedLogger, SecurityEventEmitter } from '@libs/observability';
import { CodeCleanup } from '../services/code-cleanup.service.js';
import { AuditChainCheck } from '../services/audit-chain-check.service.js';
import { CustomerIdleSweep } from '../services/customer-idle-sweep.service.js';
import { ProgressRetentionJob } from '../services/progress-retention.service.js';
import { SessionCleanup } from '../services/session-cleanup.service.js';

/** The tenant of the platform's own actions; its audit chain is checked with the others. */
const PLATFORM_TENANT_ID = '00000000-0000-0000-0000-000000000001';

export interface SchedulerSettings {
  readonly appEnv: string;
  readonly env: SettingsSource;
  readonly security: SecurityConfig;
  readonly local?: LocalSettings;
}

export function composeScheduler(settings: SchedulerSettings, resources: AppResources, jobsDatabase: ReturnType<typeof createDatabase>) {
  const { appEnv, env, security, local } = settings;
  const standInSettings = local && { keySeed: local.keySeed, smsFile: local.smsFile, tenantIds: [local.tenantId] };
  const standIn = <K extends Parameters<typeof localStandIn>[1]>(name: K) => localStandIn(appEnv, name, standInSettings);
  const now = () => Date.now();
  const logger = new MaskedLogger();
  const events = new SecurityEventEmitter(logger);
  const { context, tenants, tx, audit, auditEntries, auditHasher } = openData(resources, standIn('KeyServicePort'));
  const times = new JobsConfig(env).values();
  const lister = standIn('TenantLister');
  const runner = { forTenant: <T>(tenantId: string, work: () => Promise<T>) => context.run({ tenantId }, work) };
  const onError = (error: unknown) => logger.error('scheduled job step failed', { reason: error instanceof Error ? error.name : 'unknown' });

  const sessions = new DatabaseSessionRepository(tenants, jobsDatabase);
  const tenantSettings = standIn('TenantSettingsPort');
  const sessionTimes = security.session();
  const limits = { idleSeconds: sessionTimes.idleSeconds, absoluteSeconds: sessionTimes.absoluteSeconds };
  const ender = new SessionEnd(sessions, { record: (event) => audit.record({ ...event, kind: 'action' } as never) }, tx);
  const idlePolicy = new IdleSessionPolicy(new SessionSettingsProvider(tenantSettings, new CustomerSessionConfig(env).values()), security, now);

  const cleanup = new SessionCleanup(sessions, lister, ender, runner, now, limits, { batchSize: times.batchSize, onError, removal: { sessions, keepSeconds: times.sessionKeepSeconds } });
  const codeCleanup = new CodeCleanup({
    stale: new DatabaseRegistrationCleanupRepository(jobsDatabase), keepSeconds: times.codeKeepSeconds, now,
    record: (what) => runner.forTenant(PLATFORM_TENANT_ID, () => audit.record({ kind: 'action', actorId: 'system', tenantId: PLATFORM_TENANT_ID, what, result: 'applied' })),
  });
  const idleSweep = new CustomerIdleSweep({ tenants: lister, runner, policy: idlePolicy, sessions, ender, transaction: tx, now, batchSize: times.batchSize, onError });
  const retention = new ProgressRetentionJob({
    tenants: lister, runner, policy: new RetentionPolicy(tenantSettings, now), progress: new DatabaseProgressRepository(tenants), transaction: tx, audit,
    batchSize: times.batchSize, tenant: context, onError,
  });
  const chainTenants = { listTenantIds: async () => [...(await lister.listTenantIds()), PLATFORM_TENANT_ID] };
  const chainCheck = new AuditChainCheck(chainTenants, runner, new AuditChainVerifier(auditEntries, auditHasher), events);

  const jobs = [
    { name: 'session cleanup', seconds: times.cleanupSeconds, run: () => cleanup.run() },
    { name: 'code cleanup', seconds: times.cleanupSeconds, run: () => codeCleanup.run() },
    { name: 'idle sweep', seconds: times.sweepSeconds, run: () => idleSweep.run() },
    { name: 'progress retention', seconds: times.retentionSeconds, run: () => retention.run() },
    { name: 'audit chain check', seconds: times.chainCheckSeconds, run: () => chainCheck.run() },
  ];
  return { jobs, logger, onError };
}
