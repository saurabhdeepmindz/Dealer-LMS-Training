/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/chat-answer-mapper.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-015-BE-03
 * @story US-CUS04-015
 * @contract none
 * @slice 15  @action new  @kind service
 */

import type { MessageKey } from '../constants/standard-wording.js';
import type { ChatAnswer, ChatKind } from '../interfaces/chat-answer.interface.js';

/**
 * Class RTM: ST-CUS04-015-BE-03 | US-CUS04-015 | none | criteria none of its own (platform controls apply)
 * @class ChatAnswerMapper
 * In plain words: Does one job of the story: platform passes the question to the chat component and shows what it returns. In short: map the kind of the answer (approved answer, model answer, outside, rude, empty, language, person) to the tenant's message key (AssistantMessagesService.read) and never to the chat's own ...
 * @dependencies AssistantMessagesService.read (ST-CUS04-006-BE-04); QuestionStateStore.countRude (ST-CUS04-003-BE-06); QuestionStateStore.countOutside (ST-CUS04-003-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export type WindowKind = 'approved' | 'model' | 'outside-guardrails' | 'empty' | 'too-long' | 'unreadable' | 'rude' | 'needs-a-person' | 'wrong-language';

export interface WindowAnswer {
  readonly kind: WindowKind;
  readonly text: string;
  readonly label: string | null;
  readonly videoId: string | null;
  readonly messageKey: MessageKey | null;
  readonly offerSuggestions: boolean;
}

/** The tenant's wording in the customer's language. */
export interface Wording {
  text(key: MessageKey): string;
  readonly contact: { readonly label: string | null; readonly address: string | null };
}

export interface RefusalCounts {
  readonly rude: number;
  readonly outside: number;
  readonly rudeLimit: number;
  readonly outsideLimit: number;
}

const REFUSALS: Readonly<Record<Exclude<ChatKind, 'approved' | 'model'>, readonly [WindowKind, MessageKey]>> = {
  outside: ['outside-guardrails', 'outside'],
  rude: ['rude', 'rude'],
  empty: ['empty', 'empty'],
  language: ['wrong-language', 'language'],
  unreadable: ['unreadable', 'unclear'],
  person: ['needs-a-person', 'person_needed'],
};

export class ChatAnswerMapper {
  /** A refusal always carries the tenant's wording, never the chat's; only an approved answer keeps a video. */
  toWindowAnswer(chat: ChatAnswer, wording: Wording, counts: RefusalCounts): WindowAnswer {
    if (chat.kind === 'approved' || chat.kind === 'model') {
      const model = chat.kind === 'model';
      return { kind: chat.kind, text: chat.text, label: model ? chat.label : null, videoId: model ? null : chat.videoId, messageKey: null, offerSuggestions: false };
    }
    const [kind, key] = REFUSALS[chat.kind];
    const contact = chat.kind === 'person' && wording.contact.label ? ` ${wording.contact.label}` : '';
    const offer = (chat.kind === 'rude' && counts.rude >= counts.rudeLimit) || (chat.kind === 'outside' && counts.outside >= counts.outsideLimit);
    return { kind, text: wording.text(key) + contact, label: null, videoId: null, messageKey: key, offerSuggestions: offer };
  }
}
