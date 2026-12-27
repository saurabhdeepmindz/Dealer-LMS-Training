/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/constants/dealer-list-fields.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-001-BE-07
 * @story US-TEN02-001
 * @contract none
 * @slice 1  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN02-001-BE-07 | US-TEN02-001 | none | criteria AC-SEC-TEN02-35-05
 * @class DealerListFields
 * @owasp A03 AC-SEC-TEN02-35-05
 * Control (A03): A sort or filter name that is not on the list (city, group, status) is refused [Reuse SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01)]
 * In plain words: Names of the sort and filter fields the dealer list accepts (API-NET-01, AC-SEC-TEN02-35-05).
 * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerListFields {

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-BE-07
   * In plain words: lists the fields the list may be sorted by
   * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  sortNames(): void {
    // TODO: 1 Return the fixed list: name, city, code, group, status (suggested; the HF table
    //       columns).
    // TODO: 2 SortFilterWhitelist.assertFilter refuses any other name before the query is built.
  }

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-BE-07
   * In plain words: lists the fields the list may be filtered by
   * @dependencies none
   */
  filterNames(): void {
    // TODO: 1 Return the fixed list: search text, city, group, status (API-NET-01).
    // TODO: 2 No name is built from user text; the list is a constant.
  }
}
