/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/reset-password.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-004-BE-03
 * @story US-STF01-004
 * @contract API-STA-06
 * @slice 4  @action new  @kind dto
 */

/**
 * Class RTM: ST-STF01-004-BE-03 | US-STF01-004 | API-STA-06 | criteria AC-SEC-STF01-25-02
 * @class ResetPasswordRequestDto
 * In plain words: Names and checks the fields of API-STA-06. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ResetPasswordRequestDto {
  // TODO: LLD says: (request class)
  // TODO: The fields of API-STA-06 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field token : string : required yes : From the link; works once and for 24 hours
  // TODO: field newPassword : string, 12 to 128 : required yes : Not on the list of common or breached
  //       passwords; not one of the last passwords
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
