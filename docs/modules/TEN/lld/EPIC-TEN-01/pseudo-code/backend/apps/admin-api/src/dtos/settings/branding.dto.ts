/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/branding.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-002-BE-10
 * @story US-TEN01-002
 * @contract API-SET-02
 * @slice 2  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN01-002-BE-10 | US-TEN01-002 | API-SET-02 | criteria AC-SEC-TEN01-33-03
 * @class BrandingDto
 * @owasp A03 AC-SEC-TEN01-33-03
 * Control (A03): A name, wording or colour of the wrong type, length or format is refused with a field error [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of API-SET-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class BrandingDto {

  /**
   * @story US-TEN01-002  @contract API-SET-02  @subtask ST-TEN01-002-BE-10
   * In plain words: the fields of API-SET-02 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-SET-02 (name, type, required, rule):
    // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
    //       each action; a repeat returns the first result with no second effect
    // TODO: field version : string : required yes : The version the page read; a save with an older
    //       version is refused as a conflict (the contract has no field for it yet)
    // TODO: field tenantName, programmeName : string 2 to 80, required : required yes : Plain text;
    //       shown in the customer header and on the certificate
    // TODO: field logoFileId : string or null : required no : A file made by API-FIL-01 and API-FIL-02
    //       (owner EPIC-CNT-01); null removes the logo
    // TODO: field primaryColour : string, # and six hex digits : required yes : Contrast with white
    //       text at least 4.5 to 1 (open point P-6)
    // TODO: field certificateTitle, certificateWording : string, required : required yes :
    //       Placeholders allowed: {name}, {programme}, {tenant}; any other placeholder is refused
    // TODO: field welcomeText : {en, hi} : required no : Per language; not drawn on any page (open
    //       point P-1)
    // TODO: field languageFirst : en | hi : required yes : Must be a language switched on
    // TODO: field customersMaySwitch : boolean : required yes : English and Hindi
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
