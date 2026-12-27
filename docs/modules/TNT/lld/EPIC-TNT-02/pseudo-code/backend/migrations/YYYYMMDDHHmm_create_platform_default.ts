/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_platform_default.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-001-BE-12
 * @story US-TNT02-001
 * @contract none
 * @slice 1  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT02-001-BE-12 | US-TNT02-001 | none | criteria none of its own (platform controls apply)
 * @class CreatePlatformDefaultMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreatePlatformDefaultMigration {

  /**
   * @story US-TNT02-001  @contract none  @subtask ST-TNT02-001-BE-12
   * In plain words: create table catalogue_item with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table catalogue_item with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of catalogue_item: id, kind (answer engine, speech to text, text to speech,
    //       avatar), name, quality_tier, cost_tier, status
    // TODO: Create table platform_default with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of platform_default: id, answer_engine_id, stt_id, tts_id, avatar_id,
    //       fallback_model_id, voice_length_seconds, version
  }

  /**
   * @story US-TNT02-001  @contract none  @subtask ST-TNT02-001-BE-12
   * In plain words: drop catalogue_item, platform_default in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop catalogue_item, platform_default in reverse order of creation (policy first, then
    //       table).
  }
}
