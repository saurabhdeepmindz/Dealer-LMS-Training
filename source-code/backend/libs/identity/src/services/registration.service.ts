/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/registration.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-04
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind service
 */
import type { AuditWriter } from '@libs/audit';
import { BaseException } from '@libs/common';
import type { TenantContext, TransactionHelper } from '@libs/database';
import type { FieldCipher } from '@libs/infrastructure';
import { InvalidDealerTokenException } from '../errors/invalid-dealer-token.exception.js';
import type { Registration, RegistrationRow } from '../models/registration.model.js';
import type { MobileNumberPolicy } from '../policies/mobile-number.policy.js';
import type { CustomerRepository } from '../repositories/customer/contract.js';
import type { RegistrationRepository } from '../repositories/registration/contract.js';
import type { ConsentService } from './consent.service.js';
import type { MobileLookupHasher } from './mobile-lookup-hasher.service.js';
import type { PublicTenantResolver } from './public-tenant-resolver.service.js';
import type { RegistrationHandle } from './registration-handle.service.js';

/** The route the resolver reads the tenant source for (the line on the written public list). */
export const REGISTER_PATH = '/api/customer/v1/auth/register';

export interface RegisterInput {
  readonly name: string;
  readonly mobile: string;
  readonly dealerToken: string;
  readonly language?: 'en' | 'hi';
  readonly consent: { readonly learningRecord: boolean; readonly messages?: boolean; readonly improveLessons?: boolean };
}

export interface RegisterResult {
  readonly registrationId: string;
  readonly alreadyRegistered: boolean;
}

export interface RegistrationServiceDeps {
  readonly resolver: Pick<PublicTenantResolver, 'resolve'>;
  readonly policy: Pick<MobileNumberPolicy, 'normalize'>;
  readonly hasher: Pick<MobileLookupHasher, 'hash'>;
  readonly customers: Pick<CustomerRepository, 'findByMobileHash'>;
  readonly registrations: RegistrationRepository;
  readonly cipher: Pick<FieldCipher, 'encrypt'>;
  readonly handles: Pick<RegistrationHandle, 'issue'>;
  readonly consent: Pick<ConsentService, 'notice' | 'record'>;
  readonly tenant: Pick<TenantContext, 'run'>;
  readonly tx: Pick<TransactionHelper, 'run'>;
  readonly audit: Pick<AuditWriter, 'record'>;
  readonly now: () => number;
  readonly newId: () => string;
}

const invalid = (field: string, message: string): BaseException => new BaseException('VALIDATION_FAILED', 'Some fields are not valid.', 422, [{ field, message }]);
const NAME_OK = /^[^\p{Cc}\p{Cf}<>]{2,80}$/u;
/** Who the audit entry names: the number with all but its last four digits hidden. */
export const maskedNumber = (tenDigits: string): string => `******${tenDigits.slice(-4)}`;

/**
 * RegistrationService: register. Starts a registration; nothing is a customer until the code is checked.
 * In plain words: takes the dealer and the tenant only from the signed dealer token (PublicTenantResolver; a missing, changed or
 * foreign token, or a deactivated dealer, is refused as InvalidDealerTokenException and written to the security log). The number
 * is normalised and hashed with the keyed lookup hash. A known number makes no new customer: a sign-in registration row is
 * stored with the customer linked and the answer says alreadyRegistered true. A new number is stored in one transaction: the name
 * and number encrypted (FieldCipher), the registration row, the consent choices (ConsentService.record) and an audit entry with
 * the masked number, the choices and the result. An older open registration of the same number is closed, so only one stays open.
 * The answer is the signed registration handle (RegistrationHandle) and the flag.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-04
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-04
 * @contract API-AUTH-01
 * @ac       AC-US-CUS01-003-01, AC-US-CUS01-003-02, AC-US-CUS01-003-03, AC-US-CUS01-003-04, AC-US-CUS01-003-05, AC-US-CUS01-003-06, AC-US-CUS01-003-07, AC-US-CUS01-003-08, AC-US-CUS01-003-12, AC-US-CUS01-003-13
 * @owasp A01, A09 AC-SEC-CUS-02-05; AC-SEC-CUS-02-07
 * @dependencies PublicTenantResolver.resolve (ST-CUS01-001-BE-05); MobileNumberPolicy.normalize (ST-CUS01-003-BE-06); MobileLookupHasher.hash (ST-CUS01-003-BE-07); CustomerRepository.findByMobileHash (ST-CUS01-003-BE-12); FieldCipher.encrypt (ST-CUS01-003-BE-08); ConsentService.record (ST-CUS01-002-BE-06); TransactionHelper.run (ST-PLT01-006-BE-01); AuditWriter.record (ST-PLT01-012-BE-01); RegistrationHandle.issue (ST-CUS01-003-BE-05); InvalidDealerTokenException (ST-CUS01-001-BE-13)
 */
export class RegistrationService {
  constructor(private readonly deps: RegistrationServiceDeps) {}

  async register(input: RegisterInput): Promise<RegisterResult> {
    const name = this.cleanName(input?.name);
    const choices = this.cleanConsent(input?.consent);
    const found = await this.deps.resolver.resolve({ method: 'POST', path: REGISTER_PATH, dealerToken: input?.dealerToken });
    if (found.dealerActive !== true || !found.dealerId) throw new InvalidDealerTokenException();
    const { tenantId, dealerId } = found;
    const device: RegistrationRow['device_kind'] = found.kioskId ? 'kiosk' : 'phone';
    return this.deps.tenant.run({ tenantId }, async () => {
      const digits = this.deps.policy.normalize(input.mobile);
      const mobileHash = await this.deps.hasher.hash(tenantId, digits);
      const known = await this.deps.customers.findByMobileHash(tenantId, mobileHash);
      const notice = known ? undefined : await this.deps.consent.notice(input.language);
      const language = input.language ?? notice?.language ?? known?.language ?? 'en';
      const issued = await this.deps.handles.issue(tenantId);
      const base = { id: this.deps.newId(), tenant_id: tenantId, handle_hash: issued.hash, dealer_id: dealerId, device_kind: device, language, mobile_hash: mobileHash, status: 'new' as const, created_at: new Date(this.deps.now()).toISOString() };
      const names = known
        ? { name_encrypted: known.name_encrypted, mobile_encrypted: known.mobile_encrypted, customer_id: known.id }
        : { name_encrypted: await this.deps.cipher.encrypt(name, 'customer.name'), mobile_encrypted: await this.deps.cipher.encrypt(digits, 'customer.mobile'), customer_id: null };
      await this.deps.tx.run(async () => {
        await this.closeOpen(tenantId, mobileHash);
        await this.deps.registrations.insert(tenantId, { ...base, ...names });
        if (!known && notice) await this.deps.consent.record({ owner: { registrationId: base.id }, messages: choices.messages, improveLessons: choices.improveLessons, noticeVersion: notice.noticeVersion, languageShown: notice.language, channel: device });
        await this.deps.audit.record({
          kind: 'action', result: 'applied', tenantId, actorId: maskedNumber(digits),
          what: known ? 'registration repeated for a known number' : `registration made; consent: ${['learning-record', ...(choices.messages ? ['messages'] : []), ...(choices.improveLessons ? ['improve-lessons'] : [])].join(', ')} (notice ${notice?.noticeVersion})`,
        });
      });
      return { registrationId: issued.handle, alreadyRegistered: known !== undefined };
    });
  }

  private async closeOpen(tenantId: string, mobileHash: string): Promise<void> {
    const open: Registration | undefined = await this.deps.registrations.findOpenByMobileHash(tenantId, mobileHash);
    if (open) await this.deps.registrations.markUsed(tenantId, open.id, open.customer_id);
  }

  private cleanName(raw: unknown): string {
    const name = typeof raw === 'string' ? raw.trim() : '';
    if (!NAME_OK.test(name)) throw invalid('name', 'The name must be 2 to 80 plain characters.');
    return name;
  }

  private cleanConsent(raw: RegisterInput['consent'] | undefined): { messages: boolean; improveLessons: boolean } {
    if (raw?.learningRecord !== true) throw invalid('consent.learningRecord', 'The learning record is needed for the programme.');
    return { messages: raw.messages === true, improveLessons: raw.improveLessons === true };
  }
}
