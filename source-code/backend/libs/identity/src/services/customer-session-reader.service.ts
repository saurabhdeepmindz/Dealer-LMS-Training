/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/customer-session-reader.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-001-BE-03
 * @story US-CUS02-001
 * @contract API-AUTH-06
 * @slice 1  @action new  @kind service
 */
import type { FieldCipher } from '@libs/infrastructure';
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import { SessionNotFoundException } from '../errors/session-not-found.exception.js';
import type { DeviceKind } from '../models/registration.model.js';
import type { CustomerRepository } from '../repositories/customer/contract.js';
import type { SessionService } from './session.service.js';
import type { EffectiveSessionTimes } from './session-settings-provider.service.js';

/** What the reader needs of SessionSettingsProvider.forTenant. */
export interface SessionTimesProvider {
  forTenant(tenantId: string, deviceKind: DeviceKind): Promise<EffectiveSessionTimes>;
}

/** What the reader needs to know about the device of a session: kiosk or phone (the column is open point P-1 of the LLD; until it is decided the answer is kiosk). */
export interface SessionDeviceKinds {
  kindOf(tenantId: string, sessionId: string): Promise<DeviceKind>;
}

export interface CustomerSessionReaderDeps {
  readonly sessions: Pick<SessionService, 'validate'>;
  readonly customers: Pick<CustomerRepository, 'findById'>;
  readonly settings: SessionTimesProvider;
  readonly cipher: Pick<FieldCipher, 'decrypt'>;
  /** The tenant of the platform context (TenantContext.requireTenant), set from the verified token. */
  readonly tenant: { requireTenant(): string };
  readonly deviceKinds?: SessionDeviceKinds;
}

export interface SessionReadInput {
  /** The session of the verified token, never a request field. */
  readonly sessionId: string;
  /** The customer of the verified token, never a request field. */
  readonly customerId: string;
}

/** The answer of API-AUTH-06 before it is shaped: the mobile number is never part of it. */
export interface SessionRead {
  readonly customerId: string;
  readonly name: string;
  readonly language: string;
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
  readonly expiresAt: string;
  readonly deviceKind: DeviceKind;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS02-001-BE-03 | US-CUS02-001 | API-AUTH-06 | criteria none of its own (platform controls apply)
 * @class CustomerSessionReader
 * In plain words: Does one job of the story: platform tells the screen who is signed in and the idle times. `read` takes the tenant from the
 * platform context and the session and the customer from the verified token only; a session that is ended, expired, of another customer or of
 * another tenant gives SessionNotFoundException (404); it reads the idle and notice times for the tenant and the device kind, the name (opened
 * with the field cipher) and the language of the customer, and returns them with the end of the session. The mobile number is never read.
 * @dependencies SessionService.validate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); CustomerRepository.findById (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerSessionReader {
  constructor(private readonly deps: CustomerSessionReaderDeps) {}

  /**
   * @story US-CUS02-001  @contract API-AUTH-06  @subtask ST-CUS02-001-BE-03
   * In plain words: who is signed in and the idle times that apply to this session.
   * @dependencies SessionService.validate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); CustomerRepository.findById (other epic or framework)
   */
  async read(input: SessionReadInput): Promise<SessionRead> {
    const tenantId = this.deps.tenant.requireTenant();
    if (!text(input?.sessionId) || !text(input.customerId)) throw new SessionNotFoundException();
    const session = await this.live(tenantId, input.sessionId);
    if (session.owner_id !== input.customerId) throw new SessionNotFoundException();
    const customer = await this.deps.customers.findById(tenantId, input.customerId);
    if (!customer) throw new SessionNotFoundException();
    const kind = (await this.deps.deviceKinds?.kindOf(tenantId, session.id)) ?? 'kiosk';
    const times = await this.deps.settings.forTenant(tenantId, kind);
    const name = await this.deps.cipher.decrypt(customer.name_encrypted, 'customer.name');
    return { customerId: customer.customer_code, name, language: customer.language, idleSeconds: times.idleSeconds, noticeSeconds: times.noticeSeconds, expiresAt: session.absolute_expires_at, deviceKind: kind };
  }

  private async live(tenantId: string, sessionId: string) {
    try {
      return await this.deps.sessions.validate(tenantId, sessionId);
    } catch (error) {
      if (error instanceof SessionExpiredException) throw new SessionNotFoundException(error);
      throw error;
    }
  }
}
