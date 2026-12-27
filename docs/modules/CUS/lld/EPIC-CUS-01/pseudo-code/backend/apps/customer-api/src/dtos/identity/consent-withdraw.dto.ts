/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-002-BE-03
 * @story US-CUS01-002
 * @contract API-AUTH-07
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS01-002-BE-03 | US-CUS01-002 | API-AUTH-07 | criteria none of its own (platform controls apply)
 * @class ConsentWithdrawDto
 * In plain words: Names and checks the fields of API-AUTH-07. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConsentWithdrawDto {
  // TODO: The fields of API-AUTH-07 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field messages : boolean : required no : true withdraws the choice
  // TODO: field improveLessons : boolean : required no : true withdraws the choice
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
