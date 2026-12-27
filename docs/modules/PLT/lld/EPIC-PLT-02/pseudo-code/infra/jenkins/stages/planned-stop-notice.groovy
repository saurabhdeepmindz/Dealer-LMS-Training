/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/jenkins/stages/planned-stop-notice.groovy
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-005-IN-05
 * @story US-PLT02-005
 * @contract none (platform)
 * @slice 5  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-005-IN-05 | US-PLT02-005 | none (platform) | criteria none of its own (platform controls apply)
 * @class PlannedStopNotice
 * In plain words: A pipeline stage that tells customers before a planned stop.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PlannedStopNotice {

  /**
   * @story US-PLT02-005  @contract none (platform)  @subtask ST-PLT02-005-IN-05
   * In plain words: gives notice before work that stops the service
   * @dependencies none
   */
  announce(): void {
    // TODO: 1 Before a release that needs a stop, post the notice through the shared notice channel
    //       with the date and length of the stop (3 days ahead, open point P-4).
    // TODO: 2 If the notice is not sent the stage fails and the release waits.
  }
}
