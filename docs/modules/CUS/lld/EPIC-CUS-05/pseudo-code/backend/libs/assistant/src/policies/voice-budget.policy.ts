/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/policies/voice-budget.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-003-BE-03
 * @story US-CUS05-003
 * @contract none
 * @slice 3  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS05-003-BE-03 | US-CUS05-003 | none | criteria none of its own (platform controls apply)
 * @class VoiceBudgetPolicy
 * In plain words: Holds the tenant's voice conversation length so that speech stops when it is used up.
 * @dependencies AssistantSettingsProvider.read (ST-CUS05-001-BE-02); SpeechUnavailableException (ST-CUS05-003-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VoiceBudgetPolicy {

  /**
   * @story US-CUS05-003  @contract none  @subtask ST-CUS05-003-BE-03
   * In plain words: refuses speech when the voice time is used up
   * @dependencies AssistantSettingsProvider.read (ST-CUS05-001-BE-02); SpeechUnavailableException (ST-CUS05-003-BE-04)
   */
  assertWithinBudget(): void {
    // TODO: 1 Read the tenant's voice conversation length from AssistantSettingsProvider.read (300
    //       seconds by default).
    // TODO: 2 When the time used in this session reaches it, throw SpeechUnavailableException; typing
    //       and approved answers keep working.
    // TODO: 3 The time used is kept per session only, with no clip and no personal field.
  }
}
