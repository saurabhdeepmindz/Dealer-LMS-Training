/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/hooks/useExport.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-009-FE-10
 * @story US-TEN03-009
 * @contract none
 * @slice 9  @action new  @kind hook  @phase 2 (phase 2: administration screen)
 * @hf HF-TEN-36-customers-and-progress.html  (states: main, customer-record, customer-who-skipped-questions, no-customer-matches)
 */

/**
 * Class RTM: ST-TEN03-009-FE-10 | US-TEN03-009 | none | criteria none of its own (platform controls apply)
 * @class useExport
 * In plain words: Start and follow an export (API-RES-07, API-RES-08).
 * @dependencies ReportsService.startExport (ST-TEN03-009-FE-11); ReportsService.exportState (ST-TEN03-009-FE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useExport(): unknown {

  /**
   * @story US-TEN03-009  @contract none  @subtask ST-TEN03-009-FE-10
   * In plain words: starts the export
   * @dependencies ReportsService.startExport (ST-TEN03-009-FE-11)
   */
  function mutate(): void {
    // TODO: Call ReportsService.startExport with the report type, the filters of the page and an
    //       Idempotency-Key; show the 409 that names a running job.
  }

  /**
   * @story US-TEN03-009  @contract none  @subtask ST-TEN03-009-FE-10
   * In plain words: follows the export until it is ready
   * @dependencies ReportsService.exportState (ST-TEN03-009-FE-11)
   */
  function poll(): void {
    // TODO: 1 Call ReportsService.exportState every few seconds (suggested) until ready or failed;
    //       stop when the page closes.
    // TODO: 2 When ready, offer the short-lived address once; the file is never built on the page.
  }
}
