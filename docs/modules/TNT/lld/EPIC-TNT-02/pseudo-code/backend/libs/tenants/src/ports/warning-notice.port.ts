/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/ports/warning-notice.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-010-BE-02
 * @story US-TNT02-010
 * @contract none
 * @slice 10  @action new  @kind port
 */

/**
 * Class RTM: ST-TNT02-010-BE-02 | US-TNT02-010 | none | criteria none of its own (platform controls apply)
 * @class WarningNoticePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the notification service (e-mail and in-app bell); one notice per tenant and capability.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface WarningNoticePort {

  /**
   * @story US-TNT02-010  @contract none  @subtask ST-TNT02-010-BE-02
   * In plain words: contract of send: input, answer and refusals as in the register of LLD section 3 (Implemented by the notification service (e-mail and in-app bell); one notice per tenant and capability.).
   * @dependencies none
   */
  // TODO: Contract of send: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the notification service (e-mail and in-app bell); one notice per tenant and
  //       capability.).
  send(): unknown;
}
