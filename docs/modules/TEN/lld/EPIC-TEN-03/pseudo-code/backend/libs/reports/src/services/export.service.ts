/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/export.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-005-BE-08
 * @story US-TEN03-005
 * @contract API-RES-07, API-RES-08
 * @slice 5  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN03-005-BE-08 | US-TEN03-005 | API-RES-07, API-RES-08 | criteria AC-SEC-TEN03-36-08, AC-SEC-TEN03-36-09
 * @class ExportService
 * @owasp A01 AC-SEC-TEN03-36-08
 * Control (A01): An export address that has expired, or is used by a user of another tenant, is refused [Reuse DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform exports customers or certificates without a mobile number (phase 1). In short: validate the report type (customers or certificates only) and the filters of the page; refuse a second active export of the same type (ReportExportJobRepository.findActive, point P-10); ...
 * @dependencies ReportExportJobRepository.insert (ST-TEN03-005-BE-04); ReportExportJobRepository.findActive (ST-TEN03-005-BE-04); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); ReportExportJobRepository.find (ST-TEN03-005-BE-04); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); FileAddressPort.signDownload (other epic or framework); DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ExportService {

  /**
   * @story US-TEN03-005  @contract API-RES-07, API-RES-08  @subtask ST-TEN03-005-BE-08
   * In plain words: validate the report type (customers or certificates only) and the filters of the page; refuse a second active export of the same type (ReportExportJobRepository.findActive, point P-10); ...
   * @dependencies ReportExportJobRepository.insert (ST-TEN03-005-BE-04); ReportExportJobRepository.findActive (ST-TEN03-005-BE-04); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  start(): void {
    // TODO: Validate the report type (customers or certificates only) and the filters of the page;
    //       refuse a second active export of the same type (ReportExportJobRepository.findActive, point
    //       P-10); in one transaction insert the job row, queue the message (OutboxWriter.add) and write the
    //       audit entry for the start (AuditWriter.record); return 202 with the job
  }

  /**
   * @story US-TEN03-005  @contract API-RES-07, API-RES-08  @subtask ST-TEN03-005-BE-08
   * In plain words: read the export of the tenant (an export of another tenant gives not found); when ready, ask for a short-lived signed address bound to the tenant and the file ...
   * @dependencies ReportExportJobRepository.find (ST-TEN03-005-BE-04); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); FileAddressPort.signDownload (other epic or framework); DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  read(): void {
    // TODO: Read the export of the tenant (an export of another tenant gives not found); when ready,
    //       ask for a short-lived signed address bound to the tenant and the file
    //       (FileAddressPort.signDownload of LLD-EPIC-CNT-01); an expired address, or one used by a user of
    //       another tenant, is refused (DownloadPermissionGuard on the download route); write the audit
    //       entry for the download (AuditWriter.record)
  }
}
