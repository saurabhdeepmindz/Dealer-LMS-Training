/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/assistant-settings.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-006-BE-07
 * @story US-TEN01-006
 * @contract API-SET-06
 * @slice 6  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN01-006-BE-07 | US-TEN01-006 | API-SET-06 | criteria none of its own (platform controls apply)
 * @class AssistantSettingsDto
 * In plain words: Names and checks the fields of API-SET-06. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantSettingsDto {

  /**
   * @story US-TEN01-006  @contract API-SET-06  @subtask ST-TEN01-006-BE-07
   * In plain words: the fields of API-SET-06 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-SET-06 (name, type, required, rule):
    // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
    //       each action; a repeat returns the first result with no second effect
    // TODO: field version : string : required yes : The version the page read; a save with an older
    //       version is refused as a conflict (the contract has no field for it yet)
    // TODO: field messages : [{key, en, hi}] : required yes : Plain text, not empty, one or two short
    //       sentences
    // TODO: field restore : [key] : required no : Puts the standard wording back for the keys named
    //       (no field in the draft contract)
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
