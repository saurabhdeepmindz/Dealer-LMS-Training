/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/register.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-02
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS01-003-BE-02 | US-CUS01-003 | API-AUTH-01 | criteria AC-SEC-CUS-02-01
 * @class RegisterDto
 * @owasp A03 AC-SEC-CUS-02-01
 * Control (A03): Name or number with hostile strings is refused or stored as plain text; no query changes [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of API-AUTH-01. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RegisterDto {
  // TODO: The fields of API-AUTH-01 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field name : string 2 to 80 : required yes : Plain text; stored encrypted
  // TODO: field mobile : string, 10 digits, optional leading +91 (pattern ^\+?[0-9]{10,13}$) :
  //       required yes : Stored encrypted with a keyed hash for lookup
  // TODO: field dealerToken : string : required yes : The signed value from the QR address; fixes
  //       tenant and dealer
  // TODO: field language : en | hi : required no : The language the customer is using
  // TODO: field consent : {learningRecord: true, messages: boolean, improveLessons: boolean} :
  //       required yes : learningRecord must be true
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
