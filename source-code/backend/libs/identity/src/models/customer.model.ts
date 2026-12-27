/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/customer.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-10
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind model
 */

/**
 * Class RTM: ST-CUS01-003-BE-10 | US-CUS01-003 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class Customer
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies CustomerIdGenerator (ST-CUS01-005-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class Customer {
  // TODO: LLD says: (model)
  // TODO: Table customer: id, tenant_id, customer_code (the Customer ID), dealer_id, name_encrypted,
  //       mobile_encrypted, mobile_hash, language, created_at
  // TODO: Rule: One row per tenant and mobile_hash; Customer ID from CustomerIdGenerator; never
  //       deleted by this epic
}
