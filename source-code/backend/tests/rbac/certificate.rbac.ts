/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/tests/rbac/certificate.rbac.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-002-BE-08
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind test
 */
import type { RbacAction, RbacRole } from './rbac-matrix.js';

/** The right to read the own certificate and the right to share it (the same names as the controller; see the DECISIONS-LOG). */
const READ = 'customer.certificate.read';
const SHARE = 'customer.certificate.share';

/** The matrix entries of the certificate routes: the actions, the roles to try them with, and the public route that comes later. */
export interface CertificateRbacList {
  readonly actions: readonly RbacAction[];
  readonly roles: readonly RbacRole[];
  readonly publicLater: readonly string[];
}

/**
 * Class RTM: ST-CUS07-002-BE-08 | US-CUS07-002 | none | criteria AC-SEC-CUS-16-02
 * @class CertificateRbacEntries
 * In plain words: Entries of the certificate routes for the permission matrix test: API-CRT-01 to 03 with the permission each carries, allowed for the Customer role and refused
 * for the other roles and for no session. API-PUB-01 (the public check) is built in Sprint S12 and is listed here as the one public route to come. Each refusal gives the
 * standard error and a security-log entry (tested over HTTP in the controller test).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateRbacEntries {
  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-08
   * In plain words: gives the routes for the permission matrix
   * @dependencies none
   */
  register(): CertificateRbacList {
    return {
      actions: [
        { name: 'API-CRT-01 GET certificates/current', permission: READ },
        { name: 'API-CRT-02 GET certificates/{id}/pdf', permission: READ },
        { name: 'API-CRT-03 POST certificates/{id}/share', permission: SHARE },
      ],
      roles: [
        { name: 'customer', permissions: [READ, SHARE] },
        { name: 'dealer-viewer', permissions: ['customer.progress.save'] },
        { name: 'tenant-admin', permissions: ['tenant.certificates.list'] },
        { name: 'no-rights', permissions: [] },
      ],
      publicLater: ['API-PUB-01 public check (Sprint S12)'],
    };
  }
}
