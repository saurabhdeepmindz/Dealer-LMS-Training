/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/services/certificate-revoke.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-004-BE-04
 * @story US-TEN03-004
 * @contract API-RES-05
 * @slice 4  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN03-004-BE-04 | US-TEN03-004 | API-RES-05 | criteria AC-SEC-TEN03-37-03, AC-SEC-TEN03-37-06, AC-SEC-TEN03-37-07
 * @class CertificateRevokeService
 * @owasp A04 AC-SEC-TEN03-37-03
 * @owasp A08 AC-SEC-TEN03-37-07
 * @owasp A09 AC-SEC-TEN03-37-06
 * Control (A04): A revoked certificate cannot be changed back to Valid through the same operation [Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)]
 * Control (A08): After a revoke the signature of the certificate still verifies but the public check shows it as not valid [Reuse DocumentSigner.verify (LLD-EPIC-PLT-01)]
 * Control (A09): A revoke writes an audit entry naming who revoked which serial number, with the reason, when and the result [Reuse AuditWriter.record (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform revokes a certificate with a written reason (phase 1). In short: read the certificate of the tenant (CertificateStorePort.findOne; another tenant's id gives not found).
 * @dependencies CertificateStorePort.findOne (ST-TEN03-003-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); CertificateStorePort.markRevoked (ST-TEN03-003-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); DocumentSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateRevokeService {

  /**
   * @story US-TEN03-004  @contract API-RES-05  @subtask ST-TEN03-004-BE-04
   * In plain words: read the certificate of the tenant (CertificateStorePort.findOne; another tenant's id gives not found).
   * @dependencies CertificateStorePort.findOne (ST-TEN03-003-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); CertificateStorePort.markRevoked (ST-TEN03-003-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); DocumentSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-07)
   */
  revoke(): void {
    // TODO: 1 Read the certificate of the tenant (CertificateStorePort.findOne; another tenant's id
    //       gives not found).
    // TODO: 2 Check the step against the table
    //       (StatusTransitionPolicy.assertAllowed(CertificateStatusTransitions.table, from, to): Valid to
    //       Revoked only; a change back to Valid or a repeat is IllegalTransitionException, 409).
    // TODO: 3 In one transaction set the status, store the reason, the time and the user
    //       (CertificateStorePort.markRevoked) and write the audit entry naming who revoked which serial
    //       number, with the reason, when and the result (AuditWriter.record, TransactionHelper.run).
    // TODO: 4 The signed document is not touched: DocumentSigner.verify of the same certificate still
    //       passes, only the status shows not valid (the check page of the certificate epic reads the
    //       status).
    // TODO: 5 Return the revoked certificate
  }
}
