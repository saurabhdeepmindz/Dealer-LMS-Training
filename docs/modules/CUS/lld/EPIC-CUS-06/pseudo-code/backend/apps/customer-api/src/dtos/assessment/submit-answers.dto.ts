/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-005-BE-02
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS06-005-BE-02 | US-CUS06-005 | none | criteria AC-SEC-CUS-13-04
 * @class SubmitAnswersDto
 * @owasp A03 AC-SEC-CUS-13-04
 * Control (A03): A submit that lists a questionId not in the attempt, or an option outside 1 to 3 - when it is sent : it is refused and nothing is scored. [Reuse StrictValidationPipe (LLD-EPIC-PLT-01)]
 * In plain words: Checks the body of the submit call (API-ASM-05).
 * @dependencies IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SubmitAnswersDto {

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-02
   * In plain words: accepts the attempt id and the list of answers once
   * @dependencies IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03)
   */
  schema(): void {
    // TODO: 1 Declare attemptId (path, UUID) and the list of answers: each has questionId and option
    //       1, 2, 3 or null; the Idempotency-Key header is read by IdempotencyInterceptor.
    // TODO: 2 Refuse an unknown field, a duplicate question and an option outside 1, 2, 3.
    // TODO: 3 The list is compared with the stored answers inside the submit transaction; this class
    //       only checks the shape (AC-SEC-CUS-13-02).
  }
}
