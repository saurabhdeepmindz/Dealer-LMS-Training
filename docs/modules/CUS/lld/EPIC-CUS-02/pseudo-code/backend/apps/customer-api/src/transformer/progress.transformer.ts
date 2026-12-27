/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/progress.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-02
 * @story US-CUS02-004
 * @contract API-PRG-02
 * @slice 4  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS02-004-BE-02 | US-CUS02-004 | API-PRG-02 | criteria AC-SEC-CUS-02-X-05
 * @class ProgressTransformer
 * @owasp A02 AC-SEC-CUS-02-X-05
 * Control (A02): A progress read response is marked not to be stored by browsers [Reuse NoStoreInterceptor.intercept (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-PRG-02 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressTransformer {

  /**
   * @story US-CUS02-004  @contract API-PRG-02  @subtask ST-CUS02-004-BE-02
   * In plain words: return only what the contract answers: 200 {data:{percent, stagesStarted, stagesTotal, lessonsDone, lessonsTotal, stages:[{stageId, state: done | open | locked, percent}], ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 200 {data:{percent, stagesStarted, stagesTotal,
    //       lessonsDone, lessonsTotal, stages:[{stageId, state: done | open | locked, percent}],
    //       next:{lessonId, stageId}, scores, rewards, certificateEarned}} (suggested shape); not cacheable
    //       by browsers
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
