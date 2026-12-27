/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/check-link.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-002-BE-06
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS07-002-BE-06 | US-CUS07-002 | none | criteria none of its own (platform controls apply)
 * @class CheckLinkService
 * In plain words: Makes the public check link used by the card, the PDF and the share.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CheckLinkService {

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-06
   * In plain words: builds the link for one serial
   * @dependencies none
   */
  build(): void {
    // TODO: 1 Take the tenant's public address and the serial; add the signed code only if the owner
    //       decides so (P-2); return one address.
    // TODO: 2 The same link is used for the QR code, the share text and the PDF (ST-CUS07-002-BE-06).
  }
}
