/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/policies/certificate-transitions.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-001-BE-11
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind policy
 */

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

  /**
   * @story US-CUS07-001  @contract none  @subtask ST-CUS07-001-BE-11
   * In plain words: lists the allowed moves
   * @dependencies StatusTransitionPolicy (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
   */
  table(): void {
    // TODO: Allowed: none to issued, issued to revoked. Anything else (for example issued back to not
    //       earned) is refused by StatusTransitionPolicy and the status stays (AC-SEC-CUS-07-X-02).
  }
}
