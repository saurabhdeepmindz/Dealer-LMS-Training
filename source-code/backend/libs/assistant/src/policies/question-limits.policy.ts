/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/policies/question-limits.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-003-BE-07
 * @story US-CUS04-003
 * @contract none
 * @slice 3  @action new  @kind policy
 */

import { QuestionRefusedException } from '../errors/question-refused.exception.js';

/**
 * Class RTM: ST-CUS04-003-BE-07 | US-CUS04-003 | none | criteria none of its own (platform controls apply)
 * @class QuestionLimitsPolicy
 * @owasp A03 AC-SEC-CUS-10-03
 * Control (A03): An empty, too long or wrong-language question is refused naming the field [Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)]
 * In plain words: Holds the rules for the typed text: how long it may be and which language it may be in.
 * @dependencies AssistantLimits (ST-CUS04-001-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export type TypedKind = 'question' | 'empty' | 'wrong-language' | 'unreadable';

const LETTERS = /\p{L}/gu;
const OFFERED = /[\p{Script=Latin}\p{Script=Devanagari}]/u;

export class QuestionLimitsPolicy {
  /** Refuses no text at all and a text above the tenant's number of characters. */
  assertLength(text: string, maxChars: number): void {
    if (text === '') throw new QuestionRefusedException('text', 'Type a question.');
    if ([...text].length > maxChars) throw new QuestionRefusedException('text', 'The question is too long.');
  }

  assertLanguage(language: unknown): asserts language is 'en' | 'hi' {
    if (language !== 'en' && language !== 'hi') throw new QuestionRefusedException('language', 'Choose English or Hindi.');
  }

  /** What the text is before the chat sees it: blank, not words, another script, or a question (Hinglish is Latin). */
  kindOf(text: string): TypedKind {
    if (text.trim() === '') return 'empty';
    const letters = text.match(LETTERS);
    if (!letters) return 'unreadable';
    return letters.some((letter) => OFFERED.test(letter)) ? 'question' : 'wrong-language';
  }
}
