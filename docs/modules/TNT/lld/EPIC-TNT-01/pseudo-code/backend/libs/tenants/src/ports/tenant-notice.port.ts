/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-notice.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-004-BE-09
 * @story US-TNT01-004
 * @contract none
 * @slice 4  @action new  @kind port
 */

/**
 * Class RTM: ST-TNT01-004-BE-09 | US-TNT01-004 | none | criteria none of its own (platform controls apply)
 * @class TenantNoticePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: TBD-TNT01-04: tells the tenant administrators of a suspension or reactivation; stand-in until the notification path exists.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantNoticePort {

  /**
   * @story US-TNT01-004  @contract none  @subtask ST-TNT01-004-BE-09
   * In plain words: contract of notifyAdministrators: input, answer and refusals as in the register of LLD section 3 (TBD-TNT01-04: tells the tenant administrators of a suspension or reactivation; stand-in ...
   * @dependencies none
   */
  // TODO: Contract of notifyAdministrators: input, answer and refusals as in the register of LLD
  //       section 3 (TBD-TNT01-04: tells the tenant administrators of a suspension or reactivation; stand-in
  //       until the notification path exists.).
  notifyAdministrators(): unknown;
}
