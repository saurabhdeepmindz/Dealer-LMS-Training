/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/unanswered-question.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-004-BE-03
 * @story US-DLR01-004
 * @contract TBD-DLR01-05 (TBD-Future)
 * @slice 4  @action new  @kind transformer
 */

/**
 * Class RTM: ST-DLR01-004-BE-03 | US-DLR01-004 | TBD-DLR01-05 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class UnansweredQuestionTransformer
 * @owasp A03 AC-SEC-DLR01-X-13
 * Control (A03): It is shown as plain text and any markup or script in it does not run [Reuse OutputEncoder (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of TBD-DLR01-05 (TBD-Future) and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies OutputEncoder.render (front end) (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UnansweredQuestionTransformer {

  /**
   * @story US-DLR01-004  @contract TBD-DLR01-05 (TBD-Future)  @subtask ST-DLR01-004-BE-03
   * In plain words: the text is returned as plain text in a JSON field; markup or script in it is never interpreted by the platform, and the screens (phase 2) show it through OutputEncoder.render.
   * @dependencies OutputEncoder.render (front end) (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
   */
  toBody(): void {
    // TODO: The text is returned as plain text in a JSON field; markup or script in it is never
    //       interpreted by the platform, and the screens (phase 2) show it through OutputEncoder.render.
  }
}
