/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/rbac/assessment.rbac.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-19
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind test
 */
import type { RbacAction, RbacRole } from './rbac-matrix.js';

const TAKE = 'assessment.take';

export interface AssessmentRbacList {
  readonly actions: readonly RbacAction[];
  readonly roles: readonly RbacRole[];
  readonly later: readonly string[];
}

/**
 * Class RTM: ST-CUS06-007-BE-19 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-01
 * @class AssessmentRbacEntries
 * In plain words: The quiz routes built in this sprint (API-ASM-01, 02, 05 and 06) with the permission assessment.take, and the roles to check: allowed for the customer role, refused for every other role and for no rights. API-ASM-03 and 04 (story 003 and 004) join the list in the sprint that builds them.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssessmentRbacEntries {
  register(): AssessmentRbacList {
    return {
      actions: [
        { name: 'API-ASM-01 GET assessment/summary', permission: TAKE },
        { name: 'API-ASM-02 POST assessment/attempts', permission: TAKE },
        { name: 'API-ASM-05 POST assessment/attempts/{id}/submit', permission: TAKE },
        { name: 'API-ASM-06 GET assessment/attempts/{id}/result', permission: TAKE },
      ],
      roles: [
        { name: 'customer', permissions: [TAKE, 'customer.certificate.read'] },
        { name: 'dealer-viewer', permissions: ['customer.progress.save'] },
        { name: 'tenant-admin', permissions: ['tenant.certificates.list'] },
        { name: 'no-rights', permissions: [] },
      ],
      later: ['API-ASM-03 GET assessment/attempts/{id} (next sprint)', 'API-ASM-04 PUT assessment/attempts/{id}/answers (next sprint)'],
    };
  }
}
