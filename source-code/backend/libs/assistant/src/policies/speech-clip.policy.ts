/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/policies/speech-clip.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-004-BE-06
 * @story US-CUS04-004
 * @contract none
 * @slice 4  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS04-004-BE-06 | US-CUS04-004 | none | criteria none of its own (platform controls apply)
 * @class SpeechClipPolicy
 * @owasp A03 AC-SEC-CUS-10-05
 * Control (A03): A clip of the wrong type, too long or too large is refused and not kept [Reuse FileChecker, RequestLimitsPolicy (LLD-EPIC-PLT-01)]
 * In plain words: Holds the rules for the spoken clip: type, length and size.
 * @dependencies FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SpeechClipPolicy {

  /**
   * @story US-CUS04-004  @contract none  @subtask ST-CUS04-004-BE-06
   * In plain words: refuses a clip that is the wrong type, too long or too large
   * @dependencies FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01)
   */
  assertClip(): void {
    // TODO: 1 FileChecker.check reads the real type from the first bytes; a wrong type is refused with
    //       a 422.
    // TODO: 2 Length at most the tenant's listening limit (30 seconds by default) and size at most the
    //       size limit; a too large clip is refused with a 413.
    // TODO: 3 A refused clip is not kept anywhere.
  }
}
