/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/interfaces/assistant-limits.interface.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-07
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS04-001-BE-07 | US-CUS04-001 | none | criteria none of its own (platform controls apply)
 * @class AssistantLimits
 * In plain words: Does one job of the story: platform opens the conversation window with the assistant's face, welcome and suggested questions.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface AssistantLimits {
  readonly maxChars: number;
  readonly rudeLimit: number;
  readonly outsideLimit: number;
  readonly maxSpeechSeconds: number;
  readonly voiceMinutes: number;
  readonly fallbackOn: boolean;
  readonly waitSeconds: number;
}

/** Used when the tenant has set no value (question length, rude and outside counts from the LLD; the rest suggested, see the S18 decisions log). */
export const DEFAULT_ASSISTANT_LIMITS: AssistantLimits = Object.freeze({
  maxChars: 300,
  rudeLimit: 3,
  outsideLimit: 2,
  maxSpeechSeconds: 30,
  voiceMinutes: 10,
  fallbackOn: false,
  waitSeconds: 10,
});
