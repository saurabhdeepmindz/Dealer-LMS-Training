/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/services/reports.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-009-FE-11
 * @story US-TEN03-009
 * @contract API-RES-02
 * @slice 9  @action new  @kind api  @phase 2 (phase 2: administration screen)
 * @hf HF-TEN-36-customers-and-progress.html  (states: main, customer-record, customer-who-skipped-questions, no-customer-matches)
 */

/**
 * Class RTM: ST-TEN03-009-FE-11 | US-TEN03-009 | API-RES-02 | criteria none of its own (platform controls apply)
 * @class ReportsService
 * In plain words: Calls of the results screens (API-RES-02 to 05, 07, 08).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReportsService {

  /**
   * @story US-TEN03-009  @contract API-RES-02  @subtask ST-TEN03-009-FE-11
   * In plain words: reads the customer list
   * @dependencies none
   */
  customers(): void {
    // TODO: GET the customers route (API-RES-02) with filters and cursor through the shared api
    //       client.
  }

  /**
   * @story US-TEN03-009  @contract API-RES-02  @subtask ST-TEN03-009-FE-11
   * In plain words: reads one customer record
   * @dependencies none
   */
  customer(): void {
    // TODO: GET the record route (API-RES-03) with the customer id; the answer carries the masked
    //       mobile number only.
  }

  /**
   * @story US-TEN03-009  @contract API-RES-02  @subtask ST-TEN03-009-FE-11
   * In plain words: reads the certificate register
   * @dependencies none
   */
  certificates(): void {
    // TODO: GET the certificates route (API-RES-04) with filters and cursor.
  }

  /**
   * @story US-TEN03-009  @contract API-RES-02  @subtask ST-TEN03-009-FE-11
   * In plain words: revokes a certificate
   * @dependencies none
   */
  revoke(): void {
    // TODO: POST the revoke route (API-RES-05) with the id, the reason and an Idempotency-Key.
  }

  /**
   * @story US-TEN03-009  @contract API-RES-02  @subtask ST-TEN03-009-FE-11
   * In plain words: starts an export
   * @dependencies none
   */
  startExport(): void {
    // TODO: POST the exports route (API-RES-07) with the type, the filters and an Idempotency-Key;
    //       return the job id and the status path.
  }

  /**
   * @story US-TEN03-009  @contract API-RES-02  @subtask ST-TEN03-009-FE-11
   * In plain words: reads the export state
   * @dependencies none
   */
  exportState(): void {
    // TODO: GET the export state route (API-RES-08); return the state and, when ready, the short-lived
    //       address.
  }
}
