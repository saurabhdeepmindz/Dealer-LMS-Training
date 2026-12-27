/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/tenant-limit.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-003-BE-07
 * @story US-TNT02-003
 * @contract none
 * @slice 3  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT02-003-BE-07 | US-TNT02-003 | none | criteria none of its own (platform controls apply)
 * @class TenantLimit
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantLimit {
  // TODO: LLD says: (model)
  // TODO: Table tenant_limit: tenant_id, assistant_questions, model_calls, speech_minutes (each may be
  //       empty), model_fallback_on, whatsapp_on, voice_length_seconds, version
  // TODO: Rule: Empty means no limit; version for conflicts
}
