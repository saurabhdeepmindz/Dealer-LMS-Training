/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/dtos/programme/progress-save.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-005-BE-02
 * @story US-CUS02-005
 * @contract API-PRG-04
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS02-005-BE-02 | US-CUS02-005 | API-PRG-04 | criteria AC-SEC-CUS-02-X-03
 * @class ProgressSaveDto
 * @owasp A03 AC-SEC-CUS-02-X-03
 * Control (A03): A save with a wrong type, length or value is refused naming the field and nothing is saved [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of API-PRG-04. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressSaveDto {
  // TODO: The fields of API-PRG-04 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field lessonId (path) : string : required yes : An id of a lesson of this tenant's programme
  // TODO: field state : seen | skipped | done : required yes : Any other value is refused naming the
  //       field
  // TODO: field tipIndex : integer, 0 or more : required no : The tip the customer reached
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
