/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/branding-response.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-002-BE-11
 * @story US-TEN01-002
 * @contract API-SET-01, API-SET-02
 * @slice 2  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN01-002-BE-11 | US-TEN01-002 | API-SET-01, API-SET-02 | criteria none of its own (platform controls apply)
 * @class BrandingResponseDto
 * In plain words: Names and checks the fields of API-SET-01, API-SET-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class BrandingResponseDto {
  // TODO: LLD says: (response shape)
  // TODO: The fields of API-SET-01 (name, type, required, rule):
  // TODO: field (none) : - : required - : The tenant comes from the token
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
