/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/constants/customer-list-fields.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-002-BE-01
 * @story US-TEN03-002
 * @contract none
 * @slice 2  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN03-002-BE-01 | US-TEN03-002 | none | criteria none of its own (platform controls apply)
 * @class CustomerListFields
 * In plain words: Names of the sort and filter fields of the customer list (API-RES-02).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerListFields {

  /**
   * @story US-TEN03-002  @contract none  @subtask ST-TEN03-002-BE-01
   * In plain words: lists the fields the list may be sorted by
   * @dependencies none
   */
  sortNames(): void {
    // TODO: Return the fixed list: name, dealer, stage, progress, registered date (suggested; the HF
    //       table columns).
  }

  /**
   * @story US-TEN03-002  @contract none  @subtask ST-TEN03-002-BE-01
   * In plain words: lists the fields the list may be filtered by
   * @dependencies none
   */
  filterNames(): void {
    // TODO: Return the fixed list: search text, dealer, stage; stage values are Awareness, Education,
    //       Assessment and Completed (point P-4).
  }
}
