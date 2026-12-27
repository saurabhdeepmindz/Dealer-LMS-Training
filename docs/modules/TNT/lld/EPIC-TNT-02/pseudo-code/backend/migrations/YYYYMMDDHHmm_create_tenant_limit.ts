/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant_limit.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-003-BE-09
 * @story US-TNT02-003
 * @contract none
 * @slice 3  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT02-003-BE-09 | US-TNT02-003 | none | criteria none of its own (platform controls apply)
 * @class CreateTenantLimitMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTenantLimitMigration {

  /**
   * @story US-TNT02-003  @contract none  @subtask ST-TNT02-003-BE-09
   * In plain words: create table tenant_limit with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table tenant_limit with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of tenant_limit: tenant_id, assistant_questions, model_calls, speech_minutes (each
    //       may be empty), model_fallback_on, whatsapp_on, voice_length_seconds, version
  }

  /**
   * @story US-TNT02-003  @contract none  @subtask ST-TNT02-003-BE-09
   * In plain words: drop tenant_limit in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop tenant_limit in reverse order of creation (policy first, then table).
  }
}
