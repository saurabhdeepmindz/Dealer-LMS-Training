/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/api-key-list-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-005-BE-10
 * @story US-INT01-005
 * @contract none
 * @slice 5  @action StrictValidationPipe, SortFilterWhitelist  @kind dto
 */

/**
 * Class RTM: ST-INT01-005-BE-10 | US-INT01-005 | none | criteria none of its own (platform controls apply)
 * @class ApiKeyListQueryDto
 * In plain words: Checks the sort, filter and page of the key list.
 * @dependencies ApiKeyListFields (ST-INT01-005-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyListQueryDto {

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-10
   * In plain words: sort and filter names must be on ApiKeyListFields; any other name is refused 422.
   * @dependencies ApiKeyListFields (ST-INT01-005-BE-06)
   */
  schema(): void {
    // TODO: 1 sort and filter names must be on ApiKeyListFields; any other name is refused 422.
    // TODO: 2 page: whole number 1 or more; pageSize: whole number 1 to 100 (the maximum of the
    //       story); larger is refused.
  }
}
