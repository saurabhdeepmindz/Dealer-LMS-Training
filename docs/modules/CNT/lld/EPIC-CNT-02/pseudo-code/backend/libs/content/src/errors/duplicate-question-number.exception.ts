/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/errors/duplicate-question-number.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-002-BE-06
 * @story US-CNT02-002
 * @contract none (internal)
 * @slice 2  @action new  @kind exception
 */

/**
 * Class RTM: ST-CNT02-002-BE-06 | US-CNT02-002 | none (internal) | criteria none of its own (platform controls apply)
 * @class DuplicateQuestionNumberException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DuplicateQuestionNumberException {
  // TODO: LLD says: (409)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
