/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/code-verify.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-005-BE-02
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS01-005-BE-02 | US-CUS01-005 | API-AUTH-03 | criteria AC-SEC-CUS-04-08
 * @class CodeVerifyDto
 * @owasp A03 AC-SEC-CUS-04-08
 * Control (A03): A code that is not six digits is refused naming the field and nothing is checked [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of API-AUTH-03. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CodeVerifyDto {
  // TODO: The fields of API-AUTH-03 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field registrationId : string : required yes : From API-AUTH-01
  // TODO: field code : string, exactly 6 digits : required yes : Single use
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
