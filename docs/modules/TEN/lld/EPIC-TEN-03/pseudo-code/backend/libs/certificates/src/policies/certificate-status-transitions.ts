/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/policies/certificate-status-transitions.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-004-BE-02
 * @story US-TEN03-004
 * @contract none
 * @slice 4  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN03-004-BE-02 | US-TEN03-004 | none | criteria none of its own (platform controls apply)
 * @class CertificateStatusTransitions
 * In plain words: Allowed steps of a certificate.
 * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateStatusTransitions {

  /**
   * @story US-TEN03-004  @contract none  @subtask ST-TEN03-004-BE-02
   * In plain words: returns the table of allowed steps
   * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06)
   */
  table(): void {
    // TODO: Return one step only: Valid to Revoked. A change back to Valid, or a repeat of Revoked, is
    //       refused by StatusTransitionPolicy.assertAllowed with IllegalTransitionException (409); there is
    //       no undo in the first release (point P-7).
  }
}
