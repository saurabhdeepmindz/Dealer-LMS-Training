/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/sign-in.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-02
 * @story US-STF01-001
 * @contract API-STA-01
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-STF01-001-BE-02 | US-STF01-001 | API-STA-01 | criteria AC-SEC-STF01-41-01
 * @class SignInRequestDto
 * In plain words: Names and checks the fields of API-STA-01. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SignInRequestDto {
  // TODO: LLD says: (request and result classes SignInRequestDto, SignInResultDto)
  // TODO: The fields of API-STA-01 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field email : string, e-mail format, up to 254 : required yes : Compared without case; the
  //       answer never says whether it exists
  // TODO: field password : string, 1 to 128 (the contract file says minLength 12: see the notes) :
  //       required yes : Never written to a log or an audit entry
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
