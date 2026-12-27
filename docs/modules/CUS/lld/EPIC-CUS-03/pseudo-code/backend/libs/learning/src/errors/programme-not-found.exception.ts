/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/programme-not-found.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-001-BE-13
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS03-001-BE-13 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeNotFoundException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeNotFoundException {
  // TODO: LLD says: (404 standard error)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
