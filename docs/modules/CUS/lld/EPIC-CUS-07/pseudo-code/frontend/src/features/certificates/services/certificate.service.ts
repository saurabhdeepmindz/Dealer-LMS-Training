/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/services/certificate.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-008-FE-05
 * @story US-CUS07-008
 * @contract none
 * @slice 8  @action extend  @kind api
 * @hf HF-CUS-18-share-the-certificate.html  (states: main, no-app-to-share-with, sharing-cancelled)
 */

/**
 * Class RTM: ST-CUS07-008-FE-05 | US-CUS07-008 | none | criteria none of its own (platform controls apply)
 * @class certificateService
 * In plain words: The calls of the certificate screens.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class certificateService {

  /**
   * @story US-CUS07-008  @contract none  @subtask ST-CUS07-008-FE-05
   * In plain words: asks for the share data
   * @dependencies none
   */
  share(): void {
    // TODO: POST API-CRT-03 through the shared api client with a new Idempotency-Key; return text,
    //       picture address and check link.
  }
}
