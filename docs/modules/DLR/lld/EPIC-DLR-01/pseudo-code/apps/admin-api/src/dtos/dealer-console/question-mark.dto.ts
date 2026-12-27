/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/question-mark.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-005-BE-02
 * @story US-DLR01-005
 * @contract TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future)
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-DLR01-005-BE-02 | US-DLR01-005 | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class QuestionMarkDto
 * In plain words: Checks the question id and the key of a mark call.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionMarkDto {

  /**
   * @story US-DLR01-005  @contract TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future)  @subtask ST-DLR01-005-BE-02
   * In plain words: questionId: UUID from the path; an id of another dealer is not a validation error, the service answers 404.
   * @dependencies none
   */
  rules(): void {
    // TODO: 1 questionId: UUID from the path; an id of another dealer is not a validation error, the
    //       service answers 404.
    // TODO: 2 Idempotency-Key: 16 to 64 characters, required (missing is 400). No body field is
    //       accepted.
  }
}
