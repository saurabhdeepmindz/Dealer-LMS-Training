/**
 * @file    base.model.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/models/base.model.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-001-BE-10
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * BaseModel: forTenant, $beforeInsert. Guarded request: who may do what, and one tenant never sees another. In plain words: Every entity model of the epic extends BaseModel; reads go through forTenant.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * BaseModel: forTenant, $beforeInsert. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Every entity model of the epic extends BaseModel; reads go through forTenant.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-10
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-10
 * @contract none
 * @ac       AC-US-PLT01-001-02
 * @owasp A01 AC-SEC-PLT-02
 * @dependencies TenantContext.requireTenant
 */
export class BaseModel {
  /**
   * BaseModel.forTenant: Another user's or unit's record is never returned or changed (tenant and unit filter plus row-level security)
   * In plain words: Another user's or unit's record is never returned or changed (tenant and unit filter plus row-level security)
   *
   * @story    US-PLT01-001
   * @subtask  ST-PLT01-001-BE-10
   * @contract none
   * @ac       AC-US-PLT01-001-02
   * @dependencies TenantContext.requireTenant
   */
  forTenant(): unknown {
    // TODO: 1 Add the tenant condition (and the unit condition when the table has one) to every query built from the model; inserts take tenant_id from TenantContext.requireTenant.
  }

  /**
   * BaseModel.$beforeInsert: $beforeInsert of BaseModel.
   * In plain words: $beforeInsert of BaseModel.
   *
   * @story    US-PLT01-001
   * @subtask  ST-PLT01-001-BE-10
   * @contract none
   * @ac       AC-US-PLT01-001-02
   */
  $beforeInsert(): unknown {
    // TODO: 1 Helper of BaseModel.forTenant: do the part of the work its name says, as the steps of those methods need it (LLD slice 1).
  }
}
