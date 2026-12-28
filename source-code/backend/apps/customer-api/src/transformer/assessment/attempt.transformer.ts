/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/attempt.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-002-BE-04
 * @story US-CUS06-002
 * @contract none
 * @slice 2  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS06-002-BE-04 | US-CUS06-002 | none | criteria AC-SEC-CUS-12-01
 * @class AttemptTransformer
 * @owasp A01 AC-SEC-CUS-12-01
 * Control (A01): An attempt - when the questions are returned (API-ASM-02, API-ASM-03) : the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. [Reuse ResponseMapper (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of none and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptTransformer {

  /**
   * @story US-CUS06-002  @contract none  @subtask ST-CUS06-002-BE-04
   * In plain words: control Build each question as text, picture address and options with their position only; the shape has no field for the right option, the reason or a score (ResponseMapper.map).
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toStartView(): void {
    // TODO: control Build each question as text, picture address and options with their position only;
    //       the shape has no field for the right option, the reason or a score (ResponseMapper.map).
  }

  /**
   * @story US-CUS06-002  @contract none  @subtask ST-CUS06-002-BE-04
   * In plain words: control Build each question as text, picture address and options with their position only; the shape has no field for the right option, the reason or a score (ResponseMapper.map).
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toAttemptView(): void {
    // TODO: control Build each question as text, picture address and options with their position only;
    //       the shape has no field for the right option, the reason or a score (ResponseMapper.map).
  }
}
