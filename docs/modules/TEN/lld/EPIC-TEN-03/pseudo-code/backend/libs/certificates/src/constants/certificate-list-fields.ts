/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/constants/certificate-list-fields.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-003-BE-03
 * @story US-TEN03-003
 * @contract none
 * @slice 3  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN03-003-BE-03 | US-TEN03-003 | none | criteria none of its own (platform controls apply)
 * @class CertificateListFields
 * In plain words: Names of the sort and filter fields of the certificate register (API-RES-04).
 * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateListFields {

  /**
   * @story US-TEN03-003  @contract none  @subtask ST-TEN03-003-BE-03
   * In plain words: lists the fields the register may be sorted by
   * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  sortNames(): void {
    // TODO: 1 Return the fixed list: serial, name, dealer, date, status (suggested; the HF table
    //       columns).
    // TODO: 2 SortFilterWhitelist.assertFilter refuses any other name.
  }

  /**
   * @story US-TEN03-003  @contract none  @subtask ST-TEN03-003-BE-03
   * In plain words: lists the fields the register may be filtered by
   * @dependencies none
   */
  filterNames(): void {
    // TODO: Return the fixed list: search text, status (valid or revoked), dealer (API-RES-04).
  }
}
