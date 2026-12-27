/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/code-verification.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-005-BE-04
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind service
 */
import type { AuditWriter } from '@libs/audit';
import { BaseException } from '@libs/common';
import type { TenantContext, TransactionHelper } from '@libs/database';
import type { FieldCipher } from '@libs/infrastructure';
import type { SecurityEventEmitter } from '@libs/observability';
import { CodeExpiredException } from '../errors/code-expired.exception.js';
import { CodeLockedException } from '../errors/code-locked.exception.js';
import { CodeWrongException } from '../errors/code-wrong.exception.js';
import type { OneTimeCode } from '../models/one-time-code.model.js';
import type { Registration } from '../models/registration.model.js';
import type { CodeAttemptsPolicy } from '../policies/code-attempts.policy.js';
import type { OneTimeCodeRepository } from '../repositories/one-time-code/contract.js';
import type { RegistrationRepository } from '../repositories/registration/contract.js';
import type { CustomerProvisioner } from './customer-provisioner.service.js';
import type { CustomerSessionService } from './customer-session.service.js';
import type { OneTimeCodeHasher } from './one-time-code-hasher.service.js';
import type { RegistrationHandle } from './registration-handle.service.js';
import { maskedNumber } from './registration.service.js';

export interface VerifyInput {
  readonly registrationId: string;
  readonly code: string;
  /** The response the session cookies are written to. */
  readonly res: unknown;
}

export interface VerifyResult {
  readonly customerId: string;
  readonly name: string;
  readonly language: string;
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
  readonly returning: boolean;
}

export interface CodeVerificationDeps {
  readonly handles: Pick<RegistrationHandle, 'open'>;
  readonly registrations: Pick<RegistrationRepository, 'findByHandleHash' | 'markUsed'>;
  readonly codes: Pick<OneTimeCodeRepository, 'latestFor' | 'markUsedIfOpen'>;
  readonly hasher: Pick<OneTimeCodeHasher, 'matches'>;
  readonly attempts: Pick<CodeAttemptsPolicy, 'recordWrong' | 'isLocked'>;
  readonly provisioner: Pick<CustomerProvisioner, 'findOrCreate'>;
  readonly sessions: Pick<CustomerSessionService, 'start'>;
  readonly cipher: Pick<FieldCipher, 'decrypt'>;
  readonly tenant: Pick<TenantContext, 'run'>;
  readonly tx: Pick<TransactionHelper, 'run'>;
  readonly audit: Pick<AuditWriter, 'record'>;
  readonly events: Pick<SecurityEventEmitter, 'emit'>;
  /** From OneTimeCodeConfig: the tries before the lock, the lock time, and how many wrong tries raise an alert. */
  readonly settings: { readonly maxTries: number; readonly lockSeconds: number; readonly alertAfterTries?: number };
  readonly now: () => number;
}

export const VERIFY_ROUTE = '/api/customer/v1/auth/code/verify';
const SIX_DIGITS = /^[0-9]{6}$/;

/**
 * CodeVerificationService: verify. Checks the code and starts the customer session.
 * In plain words: opens the registration handle, finds the latest code of that registration, and refuses by state: a used, replaced
 * or missing code answers as a wrong code (nothing says whether an account exists), an expired code says CODE_EXPIRED, a locked code
 * says CODE_LOCKED with the time it opens. A wrong code is counted in one conditional update, the code locks at the limit, and the
 * answer gives the tries left. A right code is marked used with a conditional write, so of two calls at the same moment only one
 * wins; the other gets the answer of a used code. In one transaction it then makes or finds the customer (the same Customer ID for
 * a number on every device), closes the registration and starts the session. Every success, failure and lock-out is audited with the
 * masked number, and repeated failures raise a security event. Nothing is checked when the code is not six digits.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract API-AUTH-03 | subtask ST-CUS01-005-BE-04
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-04
 * @contract API-AUTH-03
 * @ac       AC-US-CUS01-005-01, AC-US-CUS01-005-02, AC-US-CUS01-005-03, AC-US-CUS01-005-04, AC-US-CUS01-005-05, AC-US-CUS01-005-06
 * @owasp A04 AC-SEC-CUS-04-05
 * @owasp A07 AC-SEC-CUS-04-03
 * @owasp A09 AC-SEC-CUS-04-09
 * @owasp A07 AC-SEC-CUS-04-10
 * @dependencies RegistrationHandle.open (ST-CUS01-003-BE-05); OneTimeCodeRepository.latestFor (ST-CUS01-004-BE-09); OneTimeCodeHasher.matches (ST-CUS01-004-BE-05); CodeAttemptsPolicy.recordWrong (ST-CUS01-004-BE-06); CustomerProvisioner.findOrCreate (ST-CUS01-005-BE-06); CustomerSessionService.start (ST-CUS01-005-BE-05); TransactionHelper.run (ST-PLT01-006-BE-01); AuditWriter.record (ST-PLT01-012-BE-01); SecurityEventEmitter.emit (ST-PLT01-013-BE-01)
 */
export class CodeVerificationService {
  constructor(private readonly deps: CodeVerificationDeps) {}

  async verify(input: VerifyInput): Promise<VerifyResult> {
    if (typeof input?.code !== 'string' || !SIX_DIGITS.test(input.code)) throw new BaseException('VALIDATION_FAILED', 'Some fields are not valid.', 422, [{ field: 'code', message: 'The code is six digits.' }]);
    const tries = this.deps.settings.maxTries;
    let opened: { tenantId: string; hash: string };
    try {
      opened = await this.deps.handles.open(input.registrationId);
    } catch (error) {
      this.deps.events.emit('sign_in_code_failures', { route: VERIFY_ROUTE });
      throw new CodeWrongException(tries, error);
    }
    const { tenantId } = opened;
    return this.deps.tenant.run({ tenantId }, async () => {
      const registration = await this.deps.registrations.findByHandleHash(tenantId, opened.hash);
      if (!registration) return this.refuse(tenantId, 'unknown', 'no registration for the handle', new CodeWrongException(tries));
      const who = await this.who(registration);
      const code = registration.status === 'used' ? undefined : await this.deps.codes.latestFor(tenantId, registration.id);
      return this.check(tenantId, registration, who, code, input);
    });
  }

  private async check(tenantId: string, reg: Registration, who: string, code: OneTimeCode | undefined, input: VerifyInput): Promise<VerifyResult> {
    const { maxTries } = this.deps.settings;
    if (!code || code.status === 'used' || code.status === 'superseded' || code.status === 'unsent') {
      return this.refuse(tenantId, who, 'code not open', new CodeWrongException(Math.max(0, maxTries - (code?.tries ?? 0))));
    }
    if (code.status === 'locked' || this.deps.attempts.isLocked(code)) {
      return this.refuse(tenantId, who, 'code locked', new CodeLockedException(code.locked_until ?? new Date(this.deps.now()).toISOString()));
    }
    if (Date.parse(code.expires_at) <= this.deps.now()) return this.refuse(tenantId, who, 'code expired', new CodeExpiredException());
    if (!(await this.deps.hasher.matches(input.code, code.id, code.code_hash))) return this.wrong(tenantId, who, code);
    return this.succeed(tenantId, reg, who, code, input);
  }

  private async wrong(tenantId: string, who: string, code: OneTimeCode): Promise<never> {
    const left = await this.deps.attempts.recordWrong(tenantId, code);
    const { maxTries, lockSeconds, alertAfterTries = 3 } = this.deps.settings;
    if (left === 0) {
      this.deps.events.emit('sign_in_code_locked', { tenant: tenantId, route: VERIFY_ROUTE });
      return this.refuse(tenantId, who, 'code locked after the last wrong try', new CodeLockedException(new Date(this.deps.now() + lockSeconds * 1000).toISOString()));
    }
    if (maxTries - left >= alertAfterTries) this.deps.events.emit('sign_in_code_failures', { tenant: tenantId, route: VERIFY_ROUTE });
    return this.refuse(tenantId, who, `wrong code, ${left} tries left`, new CodeWrongException(left));
  }

  private async succeed(tenantId: string, reg: Registration, who: string, code: OneTimeCode, input: VerifyInput): Promise<VerifyResult> {
    const done = await this.deps.tx.run(async () => {
      const won = await this.deps.codes.markUsedIfOpen(tenantId, code.id, new Date(this.deps.now()).toISOString());
      if (won !== 1) return undefined;
      const { customer, created } = await this.deps.provisioner.findOrCreate({ tenantId, registration: reg });
      await this.deps.registrations.markUsed(tenantId, reg.id, customer.id);
      const session = await this.deps.sessions.start({ tenantId, customerId: customer.id, unitId: customer.dealer_id, res: input.res });
      await this.deps.audit.record({ kind: 'action', result: 'applied', tenantId, actorId: who, what: `sign-in succeeded (${created ? 'new customer' : 'returning customer'})` });
      return { customer, created, session };
    });
    if (!done) {
      return this.refuse(tenantId, who, 'code already used by another request', new CodeWrongException(Math.max(0, this.deps.settings.maxTries - code.tries)));
    }
    const name = await this.deps.cipher.decrypt(done.customer.name_encrypted, 'customer.name');
    return { customerId: done.customer.customer_code, name, language: done.customer.language, idleSeconds: done.session.idleSeconds, noticeSeconds: done.session.noticeSeconds, returning: !done.created };
  }

  private async refuse(tenantId: string, who: string, why: string, error: BaseException): Promise<never> {
    await this.deps.audit.record({ kind: 'refusal', result: 'refused', tenantId, actorId: who, what: `sign-in refused: ${why}` });
    throw error;
  }

  /** The masked number of the registration, for the audit entry; never the full number. */
  private async who(reg: Registration): Promise<string> {
    try {
      return maskedNumber(await this.deps.cipher.decrypt(reg.mobile_encrypted, 'customer.mobile'));
    } catch {
      return 'unknown';
    }
  }
}
