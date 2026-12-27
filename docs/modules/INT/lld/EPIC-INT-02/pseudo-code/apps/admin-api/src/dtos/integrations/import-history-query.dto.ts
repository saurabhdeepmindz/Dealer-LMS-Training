/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/import-history-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-011-BE-02
 * @story US-INT02-011
 * @contract none
 * @slice 11  @action StrictValidationPipe  @kind dto
 */

/**
 * Class RTM: ST-INT02-011-BE-02 | US-INT02-011 | none | criteria none of its own (platform controls apply)
 * @class ImportHistoryQueryDto
 * In plain words: Checks the page and sort of the import history.
 * @dependencies ImportHistoryFields (ST-INT02-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportHistoryQueryDto {

  /**
   * @story US-INT02-011  @contract none  @subtask ST-INT02-011-BE-02
   * In plain words: page: whole number 1 or more; pageSize: whole number 1 to 100 (story maximum); sort: a name from ImportHistoryFields only.
   * @dependencies ImportHistoryFields (ST-INT02-011-BE-04)
   */
  schema(): void {
    // TODO: 1 page: whole number 1 or more; pageSize: whole number 1 to 100 (story maximum); sort: a
    //       name from ImportHistoryFields only.
    // TODO: 2 Unknown fields are refused.
  }
}
