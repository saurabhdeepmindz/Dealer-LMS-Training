/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_vehicle_model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-007-BE-10
 * @story US-CNT03-007
 * @contract none (internal)
 * @slice 7  @action new  @kind migration
 */

/**
 * Class RTM: ST-CNT03-007-BE-10 | US-CNT03-007 | none (internal) | criteria none of its own (platform controls apply)
 * @class CreateVehicleModelMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateVehicleModelMigration {

  /**
   * @story US-CNT03-007  @contract none (internal)  @subtask ST-CNT03-007-BE-10
   * In plain words: create table vehicle_model_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table vehicle_model_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Create table hotspot_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
  }

  /**
   * @story US-CNT03-007  @contract none (internal)  @subtask ST-CNT03-007-BE-10
   * In plain words: drop vehicle_model_model, hotspot_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop vehicle_model_model, hotspot_model in reverse order of creation (policy first, then
    //       table).
  }
}
