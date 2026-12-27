/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/services/tip-language-picker.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-08
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind service
 */
import type { LocalText } from '../ports/lesson-source.port.js';

/**
 * Class RTM: ST-CUS03-003-BE-08 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class TipLanguagePicker
 * In plain words: Does one job of the story: it chooses the text of a tip in the customer's language. When that language has no text it falls back to the tenant's default language (the customer is not blocked); when that has none either it uses any other language that has a text (the first by language code, so the answer is the same every time); it never returns an empty text and refuses when no language has one.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface PickedText {
  readonly text: string;
  /** The language the text is in, so the screen can tell the customer when it is not the language asked for. */
  readonly usedLanguage: string;
}

const LANGUAGE = /^[a-z]{2}(-[A-Za-z]{2})?$/;
const present = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

export class TipLanguagePicker {
  /** The text in `language`, else in `defaultLanguage`, else in the first other language that has one; refuses when no language has a text. */
  pick(texts: LocalText, language: string, defaultLanguage: string): PickedText {
    if (typeof texts !== 'object' || texts === null || Array.isArray(texts) || !Object.values(texts).every((t) => typeof t === 'string')) throw new Error('TipLanguagePicker: the texts are not a list of texts by language');
    if (typeof language !== 'string' || !LANGUAGE.test(language) || typeof defaultLanguage !== 'string' || !LANGUAGE.test(defaultLanguage)) throw new Error('TipLanguagePicker: the language is not a language code');
    for (const wanted of [language, defaultLanguage]) {
      const found = texts[wanted];
      if (present(found)) return { text: found, usedLanguage: wanted };
    }
    const other = Object.keys(texts).sort().find((k) => present(texts[k]));
    if (other === undefined) throw new Error('TipLanguagePicker: no language has a text');
    return { text: texts[other] as string, usedLanguage: other };
  }
}
