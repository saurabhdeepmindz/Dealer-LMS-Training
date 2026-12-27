/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/dtos/assessment/save-answer.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-004-BE-02
 * @story US-CUS06-004
 * @contract none
 * @slice 4  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS06-004-BE-02 | US-CUS06-004 | none | criteria AC-SEC-CUS-12-04
 * @class SaveAnswerDto
 * @owasp A03 AC-SEC-CUS-12-04
 * Control (A03): An answer with a wrong type, an option number outside 1 to 3 or a missing field - when it is sent to API-ASM-04 : the server refuses it with the standard error naming the field. [Reuse StrictValidationPipe (LLD-EPIC-PLT-01)]
 * In plain words: Checks the body of the save-answer call (API-ASM-04).
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); QuestionNotInAttemptException (ST-CUS06-004-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SaveAnswerDto {

  /**
   * @story US-CUS06-004  @contract none  @subtask ST-CUS06-004-BE-02
   * In plain words: accepts the question and one option, or a skip
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); QuestionNotInAttemptException (ST-CUS06-004-BE-06)
   */
  schema(): void {
    // TODO: 1 Declare attemptId (path, UUID), questionId or number, and option as 1, 2, 3 or null;
    //       null means the question is skipped.
    // TODO: 2 An unknown field or an option outside 1, 2, 3 is refused with the standard 422 body
    //       (StrictValidationPipe).
    // TODO: 3 Whether the question belongs to the attempt is checked by the service
    //       (QuestionNotInAttemptException), not here.
  }
}
