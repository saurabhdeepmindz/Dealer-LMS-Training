/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/result.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-006-BE-02
 * @story US-CUS06-006
 * @contract none
 * @slice 6  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS06-006-BE-02 | US-CUS06-006 | none | criteria AC-SEC-CUS-14-02, AC-SEC-CUS-15-03
 * @class ResultTransformer
 * @owasp A01 AC-SEC-CUS-14-02
 * Control (A01): The result response - when it is read : it holds counts, pass mark, passed flag and lessons to revisit only, never the answer key. [Reuse ResponseMapper (LLD-EPIC-PLT-01)]
 * In plain words: Shapes the result so that only the named result fields leave.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ResultTransformer {

  /**
   * @story US-CUS06-006  @contract none  @subtask ST-CUS06-006-BE-02
   * In plain words: returns counts, percent, pass mark, lessons and certificate id
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05)
   */
  toView(): void {
    // TODO: 1 Call ResponseMapper.map with the shape: correct, wrong, skipped, questionCount, percent
    //       (worked out from the stored counts), passMark, passed.
    // TODO: 2 Add lessons to revisit as id, title and question count; add the certificate id and
    //       serial when issued.
    // TODO: 3 No answer key and no per-question right or wrong; the route sets the no-store header
    //       (NoStoreInterceptor).
  }
}
