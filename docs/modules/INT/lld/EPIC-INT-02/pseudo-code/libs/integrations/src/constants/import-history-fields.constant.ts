/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/constants/import-history-fields.constant.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-011-BE-04
 * @story US-INT02-011
 * @contract none
 * @slice 11  @action SortFilterWhitelist  @kind service
 */

/**
 * Class RTM: ST-INT02-011-BE-04 | US-INT02-011 | none | criteria none of its own (platform controls apply)
 * @class ImportHistoryFields
 * In plain words: The sort names of the import history.
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportHistoryFields {
  // TODO: Sort names: startedAt, state, added, refused (suggested list); the default is startedAt,
  //       newest first.
  // TODO: Used by SortFilterWhitelist.assertSort.
}
