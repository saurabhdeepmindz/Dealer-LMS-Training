/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/tenant-dashboard-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-001-BE-08
 * @story US-TEN03-001
 * @contract API-RES-01
 * @slice 1  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN03-001-BE-08 | US-TEN03-001 | API-RES-01 | criteria none of its own (platform controls apply)
 * @class TenantDashboardQueryDto
 * In plain words: Names and checks the fields of API-RES-01. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantDashboardQueryDto {

  /**
   * @story US-TEN03-001  @contract API-RES-01  @subtask ST-TEN03-001-BE-08
   * In plain words: the fields of API-RES-01 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-RES-01 (name, type, required, rule):
    // TODO: field period (query) : today | last-7-days | last-30-days | programme-to-date (default) :
    //       required no : The four periods of the HF page; any other value is refused
    // TODO: field group (query) : string : required no : A dealer group (open point P-1)
    // TODO: field city (query) : string : required no : A city of the tenant's dealers (open point
    //       P-1)
    // TODO: field dealer (query) : string : required no : Opens one dealer (FR-042.2)
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
