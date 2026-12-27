/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/not-earned-builder.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-002-BE-04
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS07-002-BE-04 | US-CUS07-002 | none | criteria AC-SEC-CUS-19-02
 * @class NotEarnedBuilder
 * @owasp A04 AC-SEC-CUS-19-02
 * Control (A04): A customer sees the not-yet-earned state - when they change the progress or result values in the request : the server ignores them and uses the stored progress and result. [New]
 * In plain words: Does one job of the story: platform gives the customer's certificate or the not-yet-earned state. In short: control Read the stored stage completion (StageCompletionReaderPort.openStages) and the stored quiz status (AttemptSummaryService.summarise); ignore any progress or result value in the ...
 * @dependencies StageCompletionReaderPort.openStages (other epic or framework); AttemptSummaryService.summarise (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NotEarnedBuilder {

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-04
   * In plain words: control Read the stored stage completion (StageCompletionReaderPort.openStages) and the stored quiz status (AttemptSummaryService.summarise); ignore any progress or result value in the ...
   * @dependencies StageCompletionReaderPort.openStages (other epic or framework); AttemptSummaryService.summarise (other epic or framework)
   */
  build(): void {
    // TODO: control Read the stored stage completion (StageCompletionReaderPort.openStages) and the
    //       stored quiz status (AttemptSummaryService.summarise); ignore any progress or result value in the
    //       request. Return the three steps and what is still open.
  }
}
