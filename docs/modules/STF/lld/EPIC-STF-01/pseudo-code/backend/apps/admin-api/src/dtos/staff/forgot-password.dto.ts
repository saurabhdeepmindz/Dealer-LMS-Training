/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/forgot-password.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-004-BE-02
 * @story US-STF01-004
 * @contract API-STA-05
 * @slice 4  @action new  @kind dto
 */

/**
 * Class RTM: ST-STF01-004-BE-02 | US-STF01-004 | API-STA-05 | criteria AC-SEC-STF01-25-01
 * @class ForgotPasswordRequestDto
 * In plain words: Names and checks the fields of API-STA-05. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ForgotPasswordRequestDto {
  // TODO: LLD says: (request class)
  // TODO: The fields of API-STA-05 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field email : string, e-mail format : required yes : Known or unknown: the answer is the
  //       same
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
