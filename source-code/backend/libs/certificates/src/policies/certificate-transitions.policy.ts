/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/policies/certificate-transitions.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-11
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind policy
 */
/** The shape of a transition table of the platform (`TransitionTable` of the core library; written here because a library of this layer may not import the core library). */
export interface CertificateTransitionTable {
  readonly name: string;
  readonly allowed: Readonly<Record<string, readonly string[]>>;
}

/** What this class needs from `StatusTransitionPolicy` (platform, ST-PLT01-005-BE-01): the real class is given at wiring; it throws the standard 409 error. */
export interface TransitionAsserter {
  assertAllowed(table: CertificateTransitionTable, from: string, to: string): void;
}

const TABLE: CertificateTransitionTable = Object.freeze({
  name: 'certificate',
  allowed: Object.freeze({ none: Object.freeze(['issued']), issued: Object.freeze(['revoked']), revoked: Object.freeze([]) }),
});

/**
 * Class RTM: ST-CUS07-001-BE-11 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-02
 * @class CertificateTransitions
 * @owasp A04 AC-SEC-CUS-07-X-02
 * Control (A04): A certificate status - when a change that is not an allowed step is requested (for example issued back to not earned) : it is refused and the status stays. [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * In plain words: The written table of allowed certificate status changes.
 * @dependencies StatusTransitionPolicy (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateTransitions {
  constructor(private readonly policy: TransitionAsserter) {}

  /** Lists the allowed moves: none to issued, issued to revoked; revoked is the end. */
  table(): CertificateTransitionTable {
    return TABLE;
  }

  /** Refuses a step that is not in the table (the platform policy throws the standard 409 error); it changes nothing, so the caller keeps the old status. */
  assertAllowed(from: string, to: string): void {
    this.policy.assertAllowed(TABLE, from, to);
  }
}
