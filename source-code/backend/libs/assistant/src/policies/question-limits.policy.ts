/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/policies/question-limits.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-003-BE-07
 * @story US-CUS04-003
 * @contract none
 * @slice 3  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS04-003-BE-07 | US-CUS04-003 | none | criteria none of its own (platform controls apply)
 * @class QuestionLimitsPolicy
 * @owasp A03 AC-SEC-CUS-10-03
 * Control (A03): An empty, too long or wrong-language question is refused naming the field [Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)]
 * In plain words: Holds the rules for the typed text: how long it may be and which language it may be in.
 * @dependencies AssistantLimits (ST-CUS04-001-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionLimitsPolicy {

  /**
   * @story US-CUS04-003  @contract none  @subtask ST-CUS04-003-BE-07
   * In plain words: refuses an empty or too long text
   * @dependencies AssistantLimits (ST-CUS04-001-BE-07)
   */
  assertLength(): void {
    // TODO: 1 Refuse an empty text and a text above the tenant limit (300 characters by default, read
    //       from AssistantLimits) with a 422 naming the field.
    // TODO: 2 Nothing is answered and nothing is stored when the text is refused.
  }

  /**
   * @story US-CUS04-003  @contract none  @subtask ST-CUS04-003-BE-07
   * In plain words: refuses a language other than English or Hindi
   * @dependencies none
   */
  assertLanguage(): void {
    // TODO: Accept 'en' or 'hi' only (Hinglish typed text is understood under English or Hindi:
    //       TBD-CUS04-05); refuse anything else with a 422 naming the field.
  }
}
