/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-key-revoker.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-005-BE-07
 * @story US-TNT01-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-TNT01-005-BE-07 | US-TNT01-005 | none | criteria none of its own (platform controls apply)
 * @class TenantKeyRevokerPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Revokes the API keys of a tenant; implemented by the integrations epic (later phase); stand-in marks nothing.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantKeyRevokerPort {

  /**
   * @story US-TNT01-005  @contract none  @subtask ST-TNT01-005-BE-07
   * In plain words: contract of revokeAll: input, answer and refusals as in the register of LLD section 3 (Revokes the API keys of a tenant; implemented by the integrations epic (later phase); stand-in ...
   * @dependencies none
   */
  // TODO: Contract of revokeAll: input, answer and refusals as in the register of LLD section 3
  //       (Revokes the API keys of a tenant; implemented by the integrations epic (later phase); stand-in
  //       marks nothing.).
  revokeAll(): unknown;
}
