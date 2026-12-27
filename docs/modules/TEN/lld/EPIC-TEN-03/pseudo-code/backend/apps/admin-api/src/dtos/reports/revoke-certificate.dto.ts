/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/revoke-certificate.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-004-BE-05
 * @story US-TEN03-004
 * @contract API-RES-05
 * @slice 4  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN03-004-BE-05 | US-TEN03-004 | API-RES-05 | criteria AC-SEC-TEN03-37-05
 * @class RevokeCertificateDto
 * In plain words: Names and checks the fields of API-RES-05. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RevokeCertificateDto {

  /**
   * @story US-TEN03-004  @contract API-RES-05  @subtask ST-TEN03-004-BE-05
   * In plain words: the fields of API-RES-05 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-RES-05 (name, type, required, rule):
    // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
    //       each action; a repeat returns the first result with no second effect
    // TODO: field certificateId (path) : string : required yes : A certificate of the signed-in tenant
    // TODO: field reason : string, at least 5 characters : required yes : Plain text, line breaks
    //       removed
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
