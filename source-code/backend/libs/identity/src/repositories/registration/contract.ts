/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/registration/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-11
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind repository
 */
import type { Registration, RegistrationRow } from '../../models/registration.model.js';

/**
 * RegistrationRepository: insert, findByHandleHash, findOpenByMobileHash, markUsed. Keeps the registrations that wait for a code.
 * In plain words: stores a registration, finds it by the keyed hash of its handle, finds the one open registration of a number
 * (so a repeat can replace it) and closes a registration with one conditional update (two callers at the same moment cannot both
 * win). The tenant filter is always on, so the rows of another tenant never appear; no query text is built from input. The name and
 * number are only ever the encrypted text.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-11
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-11
 * @contract API-AUTH-01
 * @dependencies TenantContext (ST-PLT01-001-BE-09); BaseModel.forTenant (ST-PLT01-001-BE-10); Registration (ST-CUS01-003-BE-09)
 */
export abstract class RegistrationRepository {
  /** Stores the registration in the tenant and gives the stored row. A second open registration for the same number, or a repeated handle, is refused with an error. */
  abstract insert(tenantId: string, row: RegistrationRow): Promise<Registration>;

  /** The registration of the tenant whose handle has this keyed hash, or undefined. */
  abstract findByHandleHash(tenantId: string, handleHash: string): Promise<Registration | undefined>;

  /** The registration of the tenant for this number that is not used yet, or undefined. */
  abstract findOpenByMobileHash(tenantId: string, mobileHash: string): Promise<Registration | undefined>;

  /** Closes a registration that is not used yet and sets its customer (or leaves it empty). Gives how many rows changed (0 or 1). */
  abstract markUsed(tenantId: string, id: string, customerId: string | null): Promise<number>;
}
