/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/attempt-transitions.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-11
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind policy
 */

/** The shape of a transition table of the platform (`TransitionTable` of the core library; written here because a library of this layer may not import the core library). */
export interface AttemptTransitionTable {
  readonly name: string;
  readonly allowed: Readonly<Record<string, readonly string[]>>;
}

/** What this class needs from `StatusTransitionPolicy` (platform, ST-PLT01-005-BE-01): the real class is given at wiring; it throws the standard 409 error. */
export interface TransitionAsserter {
  assertAllowed(table: AttemptTransitionTable, from: string, to: string): void;
}

const TABLE: AttemptTransitionTable = Object.freeze({
  name: 'quiz-attempt',
  allowed: Object.freeze({
    in_progress: Object.freeze(['submitted', 'closed']),
    submitted: Object.freeze(['passed', 'not_passed']),
    passed: Object.freeze([]),
    not_passed: Object.freeze([]),
    closed: Object.freeze([]),
  }),
});

/**
 * Class RTM: ST-CUS06-007-BE-11 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-03, AC-SEC-CUS-12-06
 * @class AttemptTransitions
 * @owasp A04 AC-SEC-CUS-06-X-03
 * @owasp A04 AC-SEC-CUS-12-06
 * Control (A04): An attempt - when the status is changed : only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted. [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * Control (A04): An attempt that is already submitted - when an answer is saved to it : the call is refused and the stored answers are unchanged. [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * In plain words: The written table of the allowed changes of the status of an attempt: In progress to Submitted or Closed, Submitted to Passed or Not passed. Nothing else; Passed, Not passed and Closed are the end.
 * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptTransitions {
  constructor(private readonly policy: TransitionAsserter) {}

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-11
   * In plain words: gives the written table to the platform policy.
   */
  table(): AttemptTransitionTable {
    return TABLE;
  }

  /** Refuses a step that is not in the table (the platform policy throws the standard 409 error); it changes nothing, so the caller keeps the old status. */
  assertAllowed(from: string, to: string): void {
    this.policy.assertAllowed(TABLE, from, to);
  }
}
