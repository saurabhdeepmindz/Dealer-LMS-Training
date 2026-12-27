/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/dealer-list-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-001-BE-10
 * @story US-TEN02-001
 * @contract API-NET-01
 * @slice 1  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN02-001-BE-10 | US-TEN02-001 | API-NET-01 | criteria AC-SEC-TEN02-35-04
 * @class DealerListQueryDto
 * @owasp A03 AC-SEC-TEN02-35-04
 * Control (A03): Name, city, code, search text and group with quote, comment or markup characters are treated as plain text [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of API-NET-01. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerListQueryDto {

  /**
   * @story US-TEN02-001  @contract API-NET-01  @subtask ST-TEN02-001-BE-10
   * In plain words: the fields of API-NET-01 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-NET-01 (name, type, required, rule):
    // TODO: field limit (query) : integer 1 to 100 : required no : Default 20, maximum 100 (register
    //       fact 1)
    // TODO: field cursor (query) : string : required no : From the last answer (meta.nextCursor)
    // TODO: field search (query) : string, up to 80 : required no : Matches name, city or dealer code;
    //       plain text
    // TODO: field city (query) : string : required no : A city that exists in the tenant's list
    // TODO: field group (query) : string : required no : A group from the tenant's list (pilot,
    //       control, region; large or small until P-2 is decided)
    // TODO: field status (query) : active | inactive : required no : Dealer status
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
