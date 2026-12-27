/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/dashboard-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-001-BE-02
 * @story US-DLR01-001
 * @contract TBD-DLR01-01 (TBD-Future)
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-DLR01-001-BE-02 | US-DLR01-001 | TBD-DLR01-01 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DashboardQueryDto
 * @owasp A03 AC-SEC-DLR01-X-08
 * Control (A03): It is refused with the field named [Reuse StrictValidationPipe (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of TBD-DLR01-01 (TBD-Future). Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DashboardQueryDto {

  /**
   * @story US-DLR01-001  @contract TBD-DLR01-01 (TBD-Future)  @subtask ST-DLR01-001-BE-02
   * In plain words: StrictValidationPipe refuses a period that is wrong in type, length or range or not on the allowed list, with the field named.
   * @dependencies StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  rules(): void {
    // TODO: StrictValidationPipe refuses a period that is wrong in type, length or range or not on the
    //       allowed list, with the field named.
  }
}
