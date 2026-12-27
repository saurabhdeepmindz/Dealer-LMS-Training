/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate_serial_counter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-001-BE-03
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS07-001-BE-03 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-01
 * @class CreateSerialCounterMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateSerialCounterMigration {

  /**
   * @story US-CUS07-001  @contract none  @subtask ST-CUS07-001-BE-03
   * In plain words: create table certificate_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table certificate_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Create table certificate_file_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
  }

  /**
   * @story US-CUS07-001  @contract none  @subtask ST-CUS07-001-BE-03
   * In plain words: drop certificate_model, certificate_file_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop certificate_model, certificate_file_model in reverse order of creation (policy first,
    //       then table).
  }
}
