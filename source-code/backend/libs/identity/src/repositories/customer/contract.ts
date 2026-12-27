/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/customer/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-12
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind repository
 */
import type { Customer, CustomerRow } from '../../models/customer.model.js';

/**
 * CustomerRepository: findByMobileHash, insert, findById, setLanguage. Keeps the customers of a tenant.
 * In plain words: finds a customer by the keyed hash of the mobile number or by id, stores a new customer, and changes the language
 * with one conditional update (two callers at the same moment cannot both win). The tenant filter is always on, so the rows of
 * another tenant never appear; no query text is built from input. The name and number are only ever the encrypted text.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-12
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-12
 * @contract API-AUTH-01
 * @dependencies BaseModel.forTenant (ST-PLT01-001-BE-10); Customer (ST-CUS01-003-BE-10); TenantContext (ST-PLT01-001-BE-09)
 */
export abstract class CustomerRepository {
  /** The customer of the tenant with this keyed hash, or undefined. */
  abstract findByMobileHash(tenantId: string, mobileHash: string): Promise<Customer | undefined>;

  /** Stores the customer in the tenant and gives the stored row. A second customer with the same hash or Customer ID is refused with an error. */
  abstract insert(tenantId: string, row: CustomerRow): Promise<Customer>;

  /** The customer of the tenant with this id, or undefined. */
  abstract findById(tenantId: string, id: string): Promise<Customer | undefined>;

  /** Changes the language only if it is still `from`. Gives how many rows changed (0 or 1). */
  abstract setLanguage(tenantId: string, id: string, from: string, to: string): Promise<number>;
}
