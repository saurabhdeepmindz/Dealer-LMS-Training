/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/model-not-covered.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-005-BE-08
 * @story US-CUS03-005
 * @contract none
 * @slice 5  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS03-005-BE-08 | US-CUS03-005 | none | criteria none of its own (platform controls apply)
 * @class ModelNotCoveredException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ModelNotCoveredException {
  // TODO: LLD says: (signal for general tips, not an error body)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
