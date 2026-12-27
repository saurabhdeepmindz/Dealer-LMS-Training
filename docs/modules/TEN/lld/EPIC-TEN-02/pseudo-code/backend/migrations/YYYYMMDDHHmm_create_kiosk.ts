/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_kiosk.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-007-BE-01
 * @story US-TEN02-007
 * @contract none
 * @slice 7  @action new  @kind migration  @phase 1
 */

/**
 * Class RTM: ST-TEN02-007-BE-01 | US-TEN02-007 | none | criteria none of its own (platform controls apply)
 * @class CreateKioskMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateKioskMigration {

  /**
   * @story US-TEN02-007  @contract none  @subtask ST-TEN02-007-BE-01
   * In plain words: create table kiosk_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table kiosk_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
  }

  /**
   * @story US-TEN02-007  @contract none  @subtask ST-TEN02-007-BE-01
   * In plain words: drop kiosk_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop kiosk_model in reverse order of creation (policy first, then table).
  }
}
