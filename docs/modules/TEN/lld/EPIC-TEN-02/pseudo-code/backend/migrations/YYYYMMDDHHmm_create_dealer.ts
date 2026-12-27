/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_dealer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-001-BE-01
 * @story US-TEN02-001
 * @contract none
 * @slice 1  @action new  @kind migration  @phase 1
 */

/**
 * Class RTM: ST-TEN02-001-BE-01 | US-TEN02-001 | none | criteria none of its own (platform controls apply)
 * @class CreateDealerMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateDealerMigration {

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-BE-01
   * In plain words: create table dealer_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table dealer_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
  }

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-BE-01
   * In plain words: drop dealer_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop dealer_model in reverse order of creation (policy first, then table).
  }
}
