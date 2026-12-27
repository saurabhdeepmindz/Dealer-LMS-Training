/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_registration_and_customer_tables.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-14
 * @story US-CUS01-003
 * @contract none
 * @slice 3  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS01-003-BE-14 | US-CUS01-003 | none | criteria none of its own (platform controls apply)
 * @class CreateRegistrationTablesMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12); Customer (ST-CUS01-003-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateRegistrationTablesMigration {

  /**
   * @story US-CUS01-003  @contract none  @subtask ST-CUS01-003-BE-14
   * In plain words: create table registration with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12); Customer (ST-CUS01-003-BE-10)
   */
  up(): void {
    // TODO: Create table registration with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of registration: id, tenant_id, handle_hash, dealer_id, device_kind (kiosk or
    //       phone), language, name_encrypted, mobile_encrypted, mobile_hash, customer_id (null until
    //       verified), status (new, code-requested, used), created_at
    // TODO: Create table customer with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
    // TODO: Columns of customer: id, tenant_id, customer_code (the Customer ID), dealer_id,
    //       name_encrypted, mobile_encrypted, mobile_hash, language, created_at
  }

  /**
   * @story US-CUS01-003  @contract none  @subtask ST-CUS01-003-BE-14
   * In plain words: drop registration, customer in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop registration, customer in reverse order of creation (policy first, then table).
  }
}
