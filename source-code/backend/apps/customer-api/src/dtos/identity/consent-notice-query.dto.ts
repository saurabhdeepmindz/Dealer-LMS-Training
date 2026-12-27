/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-002-BE-02
 * @story US-CUS01-002
 * @contract API-AUTH-08
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS01-002-BE-02 | US-CUS01-002 | API-AUTH-08 | criteria none of its own (platform controls apply)
 * @class ConsentNoticeQueryDto
 * In plain words: Names and checks the fields of API-AUTH-08. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConsentNoticeQueryDto {
  // TODO: The fields of API-AUTH-08 (name, type, required, rule):
  // TODO: field language (query) : en | hi : required no : Default is the tenant's first language
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
