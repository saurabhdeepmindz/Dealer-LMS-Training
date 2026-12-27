/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/one-time-code.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-04
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind service
 */
import type { AuditWriter } from '@libs/audit';
import { BaseException } from '@libs/common';
import type { OutboxWriter, TenantContext, TransactionHelper } from '@libs/database';
import type { FieldCipher } from '@libs/infrastructure';
import { ConnectorNotConfiguredException } from '@libs/messaging';
import type { TextMessagePort } from '@libs/messaging';
import type { SecurityEventEmitter } from '@libs/observability';
import type { CodeAttemptsPolicy } from '../policies/code-attempts.policy.js';
import type { Registration } from '../models/registration.model.js';
import type { OneTimeCodeRepository } from '../repositories/one-time-code/contract.js';
import type { RegistrationRepository } from '../repositories/registration/contract.js';
import type { MobileMasker } from './mobile-masker.service.js';
import type { OneTimeCodeHasher } from './one-time-code-hasher.service.js';
import type { RegistrationHandle } from './registration-handle.service.js';
import { maskedNumber } from './registration.service.js';

export const CODE_REQUEST_ROUTE = '/api/customer/v1/auth/code/request';
/** The effect name of the outbox entry that SmsSendJob handles. */
export const SEND_CODE_EFFECT = 'sms.send-code';

/** The numbers the service reads (OneTimeCodeConfig of config/one-time-code.ts, passed in so the library never imports the config). */
export interface CodeRequestSettings {
  readonly codeLength: number;
  readonly lifeSeconds: number;
  readonly resendWaitSeconds: number;
}

export interface CodeRequestResult {
  readonly resendAfterSeconds: number;
  readonly maskedMobile: string;
}

export interface OneTimeCodeServiceDeps {
  readonly handles: Pick<RegistrationHandle, 'open'>;
  readonly registrations: Pick<RegistrationRepository, 'findByHandleHash'>;
  readonly connector: Pick<TextMessagePort, 'isConfigured'>;
  readonly attempts: Pick<CodeAttemptsPolicy, 'assertCanRequest'>;
  readonly random: { digits(count: number): string };
  readonly hasher: Pick<OneTimeCodeHasher, 'hash'>;
  readonly codes: Pick<OneTimeCodeRepository, 'supersedeOlder' | 'insert'>;
  readonly cipher: Pick<FieldCipher, 'encrypt' | 'decrypt'>;
  readonly outbox: Pick<OutboxWriter, 'add'>;
  readonly masker: Pick<MobileMasker, 'forDisplay'>;
  readonly tenant: Pick<TenantContext, 'run'>;
  readonly tx: Pick<TransactionHelper, 'run'>;
  readonly audit: Pick<AuditWriter, 'record'>;
  readonly events: Pick<SecurityEventEmitter, 'emit'>;
  readonly settings: CodeRequestSettings;
  readonly now: () => number;
  readonly newId: () => string;
}

const conflict = (): BaseException => new BaseException('CONFLICT', 'The registration is not open. Register again.', 409, [{ field: 'registrationId', message: 'Not open.' }]);

/**
 * OneTimeCodeService: request. Makes a one-time code and queues the text message.
 * In plain words: opens the registration handle and finds the registration of the tenant; an unknown, changed or used-up one gives
 * 409. When the tenant has no working text message connector it refuses with ConnectorNotConfiguredException (503) and raises a
 * security event. It then allows one request for the number every wait period and a limited number an hour (the same refusal body
 * whether or not the number has an account). It draws the code from a secure random source and keeps only its keyed hash. In one
 * transaction it replaces the older codes of the registration, stores the new one, queues the effect sms.send-code with the code
 * and the number still encrypted, and writes an audit entry with the masked number; if any step fails nothing is queued, so no code
 * exists that was never sent. It answers the wait and the masked number only.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-04
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-04
 * @contract API-AUTH-02
 * @ac       AC-US-CUS01-004-01, AC-US-CUS01-004-02, AC-US-CUS01-004-03, AC-US-CUS01-004-04, AC-US-CUS01-004-05
 * @owasp A07 AC-SEC-CUS-02-02
 * @dependencies RegistrationHandle.open (ST-CUS01-003-BE-05); TextMessagePort.isConfigured (ST-CUS01-011-BE-02); CodeAttemptsPolicy.assertCanRequest (ST-CUS01-004-BE-06); SecureRandom.digits (ST-PLT01-008-BE-01); OneTimeCodeHasher.hash (ST-CUS01-004-BE-05); TransactionHelper.run (ST-PLT01-006-BE-01); OutboxWriter.add (ST-PLT01-006-BE-03); AuditWriter.record (ST-PLT01-012-BE-01); SecurityEventEmitter.emit (ST-PLT01-013-BE-01); MobileMasker.forDisplay (ST-CUS01-004-BE-07)
 */
export class OneTimeCodeService {
  constructor(private readonly deps: OneTimeCodeServiceDeps) {}

  async request(input: { registrationId: string }): Promise<CodeRequestResult> {
    let opened: { tenantId: string; hash: string };
    try {
      opened = await this.deps.handles.open(input?.registrationId);
    } catch {
      throw conflict();
    }
    const { tenantId } = opened;
    return this.deps.tenant.run({ tenantId }, async () => {
      const reg = await this.deps.registrations.findByHandleHash(tenantId, opened.hash);
      if (!reg || reg.status === 'used') throw conflict();
      if (!(await this.deps.connector.isConfigured(tenantId))) {
        this.deps.events.emit('connector_not_configured', { tenant: tenantId, route: CODE_REQUEST_ROUTE });
        throw new ConnectorNotConfiguredException();
      }
      await this.deps.attempts.assertCanRequest(tenantId, reg.mobile_hash);
      const digits = await this.deps.cipher.decrypt(reg.mobile_encrypted, 'customer.mobile');
      await this.issue(tenantId, reg, digits);
      return { resendAfterSeconds: this.deps.settings.resendWaitSeconds, maskedMobile: this.deps.masker.forDisplay(digits) };
    });
  }

  /** Draws the code, keeps only its hash, and in one transaction replaces the older codes, stores the new one, queues the message and audits. */
  private async issue(tenantId: string, reg: Registration, digits: string): Promise<void> {
    const code = this.deps.random.digits(this.deps.settings.codeLength);
    const id = this.deps.newId();
    const issuedAt = this.deps.now();
    const codeHash = await this.deps.hasher.hash(code, id);
    const codeEncrypted = await this.deps.cipher.encrypt(code, 'otc.code');
    await this.deps.tx.run(async (trx) => {
      await this.deps.codes.supersedeOlder(tenantId, reg.id);
      await this.deps.codes.insert(tenantId, {
        id, tenant_id: tenantId, registration_id: reg.id, code_hash: codeHash, issued_at: new Date(issuedAt).toISOString(),
        expires_at: new Date(issuedAt + this.deps.settings.lifeSeconds * 1000).toISOString(), tries: 0, locked_until: null, status: 'issued',
      });
      await this.deps.outbox.add(trx, SEND_CODE_EFFECT, { codeRecordId: id, codeEncrypted, mobileEncrypted: reg.mobile_encrypted, language: reg.language });
      await this.deps.audit.record({ kind: 'action', result: 'applied', tenantId, actorId: maskedNumber(digits), what: 'one-time code requested; text message queued' });
    });
  }
}
