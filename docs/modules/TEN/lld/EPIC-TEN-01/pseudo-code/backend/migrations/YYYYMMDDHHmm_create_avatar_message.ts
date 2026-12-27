/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_avatar_message.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-004-BE-02
 * @story US-TEN01-004
 * @contract none
 * @slice 4  @action new  @kind migration  @phase 1
 */

/**
 * Class RTM: ST-TEN01-004-BE-02 | US-TEN01-004 | none | criteria none of its own (platform controls apply)
 * @class CreateAvatarMessageMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateAvatarMessageMigration {

  /**
   * @story US-TEN01-004  @contract none  @subtask ST-TEN01-004-BE-02
   * In plain words: create table avatar_message_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table avatar_message_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
  }

  /**
   * @story US-TEN01-004  @contract none  @subtask ST-TEN01-004-BE-02
   * In plain words: drop avatar_message_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop avatar_message_model in reverse order of creation (policy first, then table).
  }
}
