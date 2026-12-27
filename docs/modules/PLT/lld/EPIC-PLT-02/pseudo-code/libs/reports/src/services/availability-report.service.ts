/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/services/availability-report.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-010-BE-10
 * @story US-PLT02-010
 * @contract none (platform)
 * @slice 10  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-010-BE-10 | US-PLT02-010 | none (platform) | criteria none of its own (platform controls apply)
 * @class AvailabilityReport
 * In plain words: Part of the story.
 * @dependencies AvailabilitySourcePort.usableShare (ST-PLT02-010-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AvailabilityReport {

  /**
   * @story US-PLT02-010  @contract none (platform)  @subtask ST-PLT02-010-BE-10
   * In plain words: read the share of usable time of the customer API and the web application for the month from AvailabilitySourcePort; compare with the target (99.5 percent, proposal P-8); return share, ...
   * @dependencies AvailabilitySourcePort.usableShare (ST-PLT02-010-BE-08)
   */
  monthly(): void {
    // TODO: Read the share of usable time of the customer API and the web application for the month
    //       from AvailabilitySourcePort; compare with the target (99.5 percent, proposal P-8); return share,
    //       minutes of downtime and met or not.
  }
}
