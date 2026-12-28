/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-001-BE-02
 * @story US-CUS06-001
 * @contract none
 * @slice 1  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS06-001-BE-02 | US-CUS06-001 | none | criteria AC-SEC-CUS-11-02
 * @class AttemptSummaryTransformer
 * @owasp A01 AC-SEC-CUS-11-02
 * Control (A01): The introduction data - when it is returned : it holds counts, pass mark and attempt status only, never a question or an answer key. [Reuse ResponseMapper (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of none and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptSummaryTransformer {

  /**
   * @story US-CUS06-001  @contract none  @subtask ST-CUS06-001-BE-02
   * In plain words: control Call ResponseMapper.map with the named shape (status, counts, pass mark, tries left, attempt id, score): no question, picture address or answer key can be added by accident.
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toView(): void {
    // TODO: control Call ResponseMapper.map with the named shape (status, counts, pass mark, tries
    //       left, attempt id, score): no question, picture address or answer key can be added by accident.
  }
}
