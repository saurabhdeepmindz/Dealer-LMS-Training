/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/tenancy/assessment.tenancy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-20
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS06-007-BE-20 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02
 * @class AssessmentTenancyEntries
 * In plain words: Entries of attempts, answers and results for the tenant-separation test.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssessmentTenancyEntries {

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-20
   * In plain words: adds the quiz data to the tenant probe
   * @dependencies none
   */
  register(): void {
    // TODO: Add quiz_attempt, quiz_answer and quiz_attempt_lesson: a caller of tenant B reads nothing
    //       of tenant A; a customer reads nothing of another customer (AC-SEC-CUS-06-X-02, 12-02).
  }
}
