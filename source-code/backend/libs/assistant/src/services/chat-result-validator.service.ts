/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/chat-result-validator.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-015-BE-02
 * @story US-CUS04-015
 * @contract none
 * @slice 15  @action new  @kind service
 */

import { ChatAnswerInvalidException } from '../errors/chat-answer-invalid.exception.js';
import { CHAT_KINDS } from '../interfaces/chat-answer.interface.js';
import type { ChatAnswer } from '../interfaces/chat-answer.interface.js';

/**
 * Class RTM: ST-CUS04-015-BE-02 | US-CUS04-015 | none | criteria none of its own (platform controls apply)
 * @class ChatResultValidator
 * @owasp A04 AC-SEC-CUS-10-08
 * Control (A04): An incomplete chat answer shows nothing and returns the try-again message [Reuse FailClosedRunner (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform passes the question to the chat component and shows what it returns. In short: check that the answer has its text, video id or none, the fallback flag, the label and the record.
 * @dependencies FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const textOrNull = (v: unknown): boolean => v === null || typeof v === 'string';
/** The longest answer shown (suggested). */
const MAX_ANSWER = 4000;

export class ChatResultValidator {
  /** Every field present; a model answer is checked and labelled; an approved one has its words. */
  assertComplete(answer: unknown): ChatAnswer {
    const a = (answer ?? {}) as Partial<Record<keyof ChatAnswer, unknown>>;
    const shaped =
      typeof answer === 'object' && (CHAT_KINDS as readonly unknown[]).includes(a.kind) && typeof a.text === 'string' && a.text.length <= MAX_ANSWER &&
      textOrNull(a.videoId) && textOrNull(a.label) && typeof a.fallback === 'boolean' && typeof a.checked === 'boolean' && typeof a.unanswered === 'boolean';
    const shown = a.kind !== 'approved' && a.kind !== 'model' ? true : text(a.text);
    const safe = a.kind !== 'model' || (a.checked === true && text(a.label));
    if (!shaped || !shown || !safe) throw new ChatAnswerInvalidException();
    return answer as ChatAnswer;
  }
}
