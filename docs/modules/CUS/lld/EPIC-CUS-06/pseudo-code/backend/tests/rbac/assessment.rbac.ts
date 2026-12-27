/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/rbac/assessment.rbac.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-19
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS06-007-BE-19 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-01
 * @class AssessmentRbacEntries
 * In plain words: Entries of the six quiz routes for the permission matrix test.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssessmentRbacEntries {

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-19
   * In plain words: adds the six routes to the permission matrix
   * @dependencies none
   */
  register(): void {
    // TODO: 1 Add API-ASM-01 to 06 with permission assessment.take: allowed for the Customer role,
    //       refused for every other role and for no session.
    // TODO: 2 Each refusal must give the standard error and a security-log entry (AC-SEC-CUS-06-X-01).
  }
}
