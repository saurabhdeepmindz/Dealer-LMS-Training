/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/controllers/reports/customer-report.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-002-BE-08
 * @story US-TEN03-002
 * @contract API-RES-02, API-RES-03
 * @slice 2  @action new  @kind controller  @phase 1
 */

/**
 * Class RTM: ST-TEN03-002-BE-08 | US-TEN03-002 | API-RES-02, API-RES-03 | criteria AC-SEC-TEN03-36-01, AC-SEC-TEN03-36-04, AC-SEC-TEN03-36-09
 * @class CustomerReportController
 * @owasp A01 AC-SEC-TEN03-36-01
 * @owasp A02 AC-SEC-TEN03-36-04
 * @owasp A09 AC-SEC-TEN03-36-09
 * Control (A01): Only a Tenant Administrator of the tenant may list or open customers, or start an export; any other caller is refused and a security log entry is written [Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)]
 * Control (A02): The customer list and record responses carry the no-store header [Reuse NoStoreInterceptor.intercept (LLD-EPIC-PLT-01)]
 * Control (A09): Opening a customer record and starting or downloading an export each write an audit entry with who, what, when and result [Reuse AuditInterceptor.intercept (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-RES-02, API-RES-03. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); AuditInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-012-BE-03); CustomerReportQuery (ST-TEN03-002-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerReportController {

  /**
   * @story US-TEN03-002  @contract API-RES-02, API-RES-03  @subtask ST-TEN03-002-BE-08
   * In plain words: role check; @NoStore so that the list and the record carry the no-store header (NoStoreInterceptor); @Audited('customer.record.open') on record (AuditInterceptor); tenant from the token; ...
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); AuditInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-012-BE-03); CustomerReportQuery (ST-TEN03-002-BE-03)
   */
  list(): void {
    // TODO: Role check; @NoStore so that the list and the record carry the no-store header
    //       (NoStoreInterceptor); @Audited('customer.record.open') on record (AuditInterceptor); tenant from
    //       the token; one call to the query
  }

  /**
   * @story US-TEN03-002  @contract API-RES-02, API-RES-03  @subtask ST-TEN03-002-BE-08
   * In plain words: role check; @NoStore so that the list and the record carry the no-store header (NoStoreInterceptor); @Audited('customer.record.open') on record (AuditInterceptor); tenant from the token; ...
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); AuditInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-012-BE-03); CustomerReportQuery (ST-TEN03-002-BE-03)
   */
  record(): void {
    // TODO: Role check; @NoStore so that the list and the record carry the no-store header
    //       (NoStoreInterceptor); @Audited('customer.record.open') on record (AuditInterceptor); tenant from
    //       the token; one call to the query
  }
}
