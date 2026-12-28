/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/interfaces/chat-answer.interface.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-015-BE-01
 * @story US-CUS04-015
 * @contract none
 * @slice 15  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS04-015-BE-01 | US-CUS04-015 | none | criteria none of its own (platform controls apply)
 * @class ChatAnswer
 * In plain words: Does one job of the story: platform passes the question to the chat component and shows what it returns.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export const CHAT_KINDS = ['approved', 'model', 'outside', 'rude', 'empty', 'language', 'unreadable', 'person'] as const;
export type ChatKind = (typeof CHAT_KINDS)[number];

export interface ChatAnswer {
  readonly kind: ChatKind;
  readonly text: string;
  readonly videoId: string | null;
  /** The answer did not come from an approved question. */
  readonly fallback: boolean;
  readonly label: string | null;
  /** The chat checked a model answer against the guardrails before returning it. */
  readonly checked: boolean;
  /** The question has no approved answer and is to be kept for the content team. */
  readonly unanswered: boolean;
  readonly version?: string;
  readonly model?: string;
}
