/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-import-report.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-005-BE-08
 * @story US-TEN02-005
 * @contract none
 * @slice 5  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN02-005-BE-08 | US-TEN02-005 | none | criteria none of its own (platform controls apply)
 * @class DealerImportReportService
 * In plain words: Reads the report of a finished bulk load (TBD-Future TBD-TEN02-04).
 * @dependencies DealerImportRepository.find (ST-TEN02-005-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerImportReportService {

  /**
   * @story US-TEN02-005  @contract none  @subtask ST-TEN02-005-BE-08
   * In plain words: reads the report of one job
   * @dependencies DealerImportRepository.find (ST-TEN02-005-BE-03)
   */
  read(): void {
    // TODO: 1 Behind the service only; no route exists yet (point P-9). Read
    //       DealerImportRepository.find inside the tenant and return accepted and refused counts and the
    //       refused rows.
    // TODO: 2 A job of another tenant answers not found.
  }
}
