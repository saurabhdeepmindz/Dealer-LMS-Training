/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_one_time_code_table.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-004-BE-12
 * @story US-CUS01-004
 * @contract none
 * @slice 4  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS01-004-BE-12 | US-CUS01-004 | none | criteria none of its own (platform controls apply)
 * @class CreateOneTimeCodeMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateOneTimeCodeMigration {

  /**
   * @story US-CUS01-004  @contract none  @subtask ST-CUS01-004-BE-12
   * In plain words: create table one_time_code with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table one_time_code with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of one_time_code: id, tenant_id, registration_id, code_hash, issued_at,
    //       expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent)
  }

  /**
   * @story US-CUS01-004  @contract none  @subtask ST-CUS01-004-BE-12
   * In plain words: drop one_time_code in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop one_time_code in reverse order of creation (policy first, then table).
  }
}
