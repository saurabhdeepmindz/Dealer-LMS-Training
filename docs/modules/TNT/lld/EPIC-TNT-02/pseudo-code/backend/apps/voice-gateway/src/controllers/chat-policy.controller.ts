/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/voice-gateway/src/controllers/chat-policy.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-009-BE-02
 * @story US-TNT02-009
 * @contract none
 * @slice 9  @action new  @kind controller
 */

/**
 * Class RTM: ST-TNT02-009-BE-02 | US-TNT02-009 | none | criteria none of its own (platform controls apply)
 * @class ChatPolicyController
 * In plain words: Route of the chat's three calls (TBD-Future transport, TBD-TNT02-02); signed calls only.
 * @dependencies SignatureGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03); SignatureVerifier (LLD-EPIC-PLT-01, ST-PLT01-017-BE-01); ReplayGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02); ChatPolicyService.session (ST-TNT02-009-BE-01); ChatPolicyService.mayUse (ST-TNT02-009-BE-01); ChatPolicyService.reportUse (ST-TNT02-009-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ChatPolicyController {

  /**
   * @story US-TNT02-009  @contract none  @subtask ST-TNT02-009-BE-02
   * In plain words: returns the active set, the voice length and the switches
   * @dependencies SignatureGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03); SignatureVerifier (LLD-EPIC-PLT-01, ST-PLT01-017-BE-01); ReplayGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02); ChatPolicyService.session (ST-TNT02-009-BE-01)
   */
  session(): void {
    // TODO: 1 Check the signature with SignatureGuard (SignatureVerifier and ReplayGuard of the
    //       platform); refuse an unsigned or replayed call.
    // TODO: 2 Take the tenant from the verified chat session; call ChatPolicyService.session; return
    //       names and numbers only, never a provider key.
  }

  /**
   * @story US-TNT02-009  @contract none  @subtask ST-TNT02-009-BE-02
   * In plain words: tells whether the chat may use a capability
   * @dependencies ChatPolicyService.mayUse (ST-TNT02-009-BE-01)
   */
  mayUse(): void {
    // TODO: Check the signature as above; call ChatPolicyService.mayUse with tenant and capability
    //       from the session; any failure answers 'not allowed' for the paid capabilities (fail closed).
  }

  /**
   * @story US-TNT02-009  @contract none  @subtask ST-TNT02-009-BE-02
   * In plain words: receives one use from the chat
   * @dependencies ChatPolicyService.reportUse (ST-TNT02-009-BE-01)
   */
  reportUse(): void {
    // TODO: Check the signature as above; the body carries use id, capability, engine and amount only;
    //       call ChatPolicyService.reportUse once; a use id seen before gives the first answer.
  }
}
