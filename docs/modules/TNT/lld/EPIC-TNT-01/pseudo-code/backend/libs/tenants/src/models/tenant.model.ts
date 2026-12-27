/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/models/tenant.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-001-BE-08
 * @story US-TNT01-001
 * @contract none
 * @slice 1  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT01-001-BE-08 | US-TNT01-001 | none | criteria none of its own (platform controls apply)
 * @class Tenant
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class Tenant {
  // TODO: LLD says: (model, platform-owned)
  // TODO: Table tenant: id, name, short_code (unique ignoring case), region, default_language,
  //       programme_name, state (Active, Suspended, Offboarded), created_at, created_by
  // TODO: Rule: No tenant_id; short code letters only, 3 to 6
}
