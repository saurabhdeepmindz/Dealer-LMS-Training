/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/update-dealer.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-002-BE-06
 * @story US-TEN02-002
 * @contract API-NET-03
 * @slice 2  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN02-002-BE-06 | US-TEN02-002 | API-NET-03 | criteria AC-SEC-TEN02-35-04
 * @class UpdateDealerDto
 * In plain words: Names and checks the fields of API-NET-03. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UpdateDealerDto {

  /**
   * @story US-TEN02-002  @contract API-NET-03  @subtask ST-TEN02-002-BE-06
   * In plain words: the fields of API-NET-03 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-NET-03 (name, type, required, rule):
    // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
    //       each action; a repeat returns the first result with no second effect
    // TODO: field dealerId (path) : string : required yes : A dealer of the signed-in tenant; any
    //       other id answers as not found
    // TODO: field name : string 2 to 80 : required no : Plain text
    // TODO: field city : string 2 to 60 : required no : Plain text
    // TODO: field group : string : required no : As API-NET-02
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
