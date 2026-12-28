/**
 * @file    conversation.port.ts
 * @module  Assistant
 * @story   US-CUS04-015
 * @subtask S20 PLAN ports
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: the one door to the chat component (rule B18); the real adapter is built by EPIC-CUS-05 (US-CUS05-005).
 */
export interface ConversationQuestion {
  readonly tenantId: string;
  readonly customerId: string;
  readonly key: string;
  readonly text: string;
  readonly language: 'en' | 'hi';
  readonly chipId: string | null;
  readonly limits: { readonly maxChars: number; readonly maxSpeechSeconds: number; readonly fallbackOn: boolean };
}

export interface ConversationPort {
  /** The answer as the chat gives it: unchecked until ChatResultValidator has passed it. */
  ask(question: ConversationQuestion): Promise<unknown>;
}
