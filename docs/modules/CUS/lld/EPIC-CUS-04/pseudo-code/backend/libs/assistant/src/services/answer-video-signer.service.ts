/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/answer-video-signer.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-005-BE-04
 * @story US-CUS04-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS04-005-BE-04 | US-CUS04-005 | none | criteria none of its own (platform controls apply)
 * @class AnswerVideoSigner
 * @owasp A01 AC-SEC-CUS-10-02
 * @owasp A01 AC-SEC-CUS-10-10
 * Control (A01): An answer id of another tenant returns no address [Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01)]
 * Control (A01): The video address is signed and time-limited; after expiry the video is not served [Reuse HmacSigner, FileStore (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform gives a signed, time-limited address for an answer video. In short: find the answer's video inside the tenant (AnswerVideoSourcePort.find); an answer id of another tenant answers VideoNotFoundException (404) and returns no address.
 * @dependencies AnswerVideoSourcePort.find (ST-CUS04-005-BE-05); MediaAddressPort.signedAddress (other epic or framework); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerVideoSigner {

  /**
   * @story US-CUS04-005  @contract none  @subtask ST-CUS04-005-BE-04
   * In plain words: find the answer's video inside the tenant (AnswerVideoSourcePort.find); an answer id of another tenant answers VideoNotFoundException (404) and returns no address.
   * @dependencies AnswerVideoSourcePort.find (ST-CUS04-005-BE-05); MediaAddressPort.signedAddress (other epic or framework); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
   */
  sign(): void {
    // TODO: 1 Find the answer's video inside the tenant (AnswerVideoSourcePort.find); an answer id of
    //       another tenant answers VideoNotFoundException (404) and returns no address.
    // TODO: 2 Ask MediaAddressPort.signedAddress (LLD-EPIC-CUS-03) for an address with a short life;
    //       after it expires the video is not served (FileStore.get of EPIC-PLT-01).
    // TODO: 3 Return the address and its expiry. No video is a normal case, not a failure: the window
    //       reads the answer as text.
  }
}
