/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/usage-warning-notifier.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-010-BE-01
 * @story US-TNT02-010
 * @contract none
 * @slice 10  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT02-010-BE-01 | US-TNT02-010 | none | criteria none of its own (platform controls apply)
 * @class UsageWarningNotifier
 * In plain words: Does one job of the story: warning at 80 percent reaches the administrators (phase 1). In short: UsageWarningRepository.listUnsent.
 * @dependencies UsageWarningRepository.listUnsent (ST-TNT02-005-BE-03); WarningNoticePort.send (ST-TNT02-010-BE-02); UsageWarningRepository.markSent (ST-TNT02-005-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UsageWarningNotifier {

  /**
   * @story US-TNT02-010  @contract none  @subtask ST-TNT02-010-BE-01
   * In plain words: UsageWarningRepository.listUnsent.
   * @dependencies UsageWarningRepository.listUnsent (ST-TNT02-005-BE-03); WarningNoticePort.send (ST-TNT02-010-BE-02); UsageWarningRepository.markSent (ST-TNT02-005-BE-03)
   */
  deliver(): void {
    // TODO: 1 UsageWarningRepository.listUnsent.
    // TODO: 2 Build one notice per tenant and capability (no personal data in the body).
    // TODO: 3 WarningNoticePort.send with a time-out (OutsideCallClient rules when the notice leaves
    //       the platform); retry later on failure.
    // TODO: 4 UsageWarningRepository.markSent on success.
  }
}
