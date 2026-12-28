/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/attempt-transitions.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-11
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS06-007-BE-11 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-03, AC-SEC-CUS-12-06
 * @class AttemptTransitions
 * @owasp A04 AC-SEC-CUS-06-X-03
 * @owasp A04 AC-SEC-CUS-12-06
 * Control (A04): An attempt - when the status is changed : only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted. [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * Control (A04): An attempt that is already submitted - when an answer is saved to it : the call is refused and the stored answers are unchanged. [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform applies the tenant's quiz settings, tries rule and question bank to every attempt) in one small place, so that the services stay short. In short: allowed steps: IN_PROGRESS to SUBMITTED, IN_PROGRESS to CLOSED, SUBMITTED to PASSED, SUBMITTED to NOT_PASSED. Nothing else.
 * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptTransitions {

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-11
   * In plain words: allowed steps: IN_PROGRESS to SUBMITTED, IN_PROGRESS to CLOSED, SUBMITTED to PASSED, SUBMITTED to NOT_PASSED. Nothing else.
   * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
   */
  table(): void {
    // TODO: Allowed steps: IN_PROGRESS to SUBMITTED, IN_PROGRESS to CLOSED, SUBMITTED to PASSED,
    //       SUBMITTED to NOT_PASSED. Nothing else.
  }
}
