/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/second-step.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-002-BE-02
 * @story US-STF01-002
 * @contract API-STA-02
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-STF01-002-BE-02 | US-STF01-002 | API-STA-02 | criteria AC-SEC-STF01-41-02
 * @class SecondStepRequestDto
 * In plain words: Names and checks the fields of API-STA-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SecondStepRequestDto {
  // TODO: LLD says: (request class; result is SignInResultDto)
  // TODO: The fields of API-STA-02 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field code : string, exactly 6 digits (pattern ^[0-9]{6}$) : required yes : Time-based code;
  //       a code already used is refused
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
