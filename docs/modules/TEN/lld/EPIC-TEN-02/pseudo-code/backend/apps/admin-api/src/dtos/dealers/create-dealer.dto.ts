/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/create-dealer.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-002-BE-05
 * @story US-TEN02-002
 * @contract API-NET-02
 * @slice 2  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN02-002-BE-05 | US-TEN02-002 | API-NET-02 | criteria AC-SEC-TEN02-35-04
 * @class CreateDealerDto
 * In plain words: Names and checks the fields of API-NET-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateDealerDto {

  /**
   * @story US-TEN02-002  @contract API-NET-02  @subtask ST-TEN02-002-BE-05
   * In plain words: name, city, code and group are plain text within length limits; unknown fields refused; type and manager stored only (point P-4)
   * @dependencies StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: Name, city, code and group are plain text within length limits; unknown fields refused;
    //       type and manager stored only (point P-4)
  }
}
