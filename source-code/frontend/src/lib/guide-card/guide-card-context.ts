/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/lib/guide-card/guide-card-context.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-012-FE-02
 * @story US-CUS03-012
 * @contract none
 * @slice 12  @action new  @kind lib
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html  (states: guide-card-line, guide-card-line, guide-card-line, guide-card-line)
 */

/** What a screen gives the context: the session name, the language and the message or tip text. Other fields are ignored. */
export interface GuideCardInput {
  readonly name?: string | null;
  readonly language: 'en' | 'hi';
  readonly text: string;
}

/** The data passed to the guide card (another code base): the first name as plain text, the language, the text and subtitles on. */
export interface GuideCardData {
  readonly firstName: string;
  readonly language: 'en' | 'hi';
  readonly text: string;
  readonly subtitles: true;
}

export const GUIDE_CARD_FIELDS: readonly string[] = Object.freeze(['firstName', 'language', 'text', 'subtitles']);

const NAME_MAX = 40;
const TEXT_MAX = 600;
/** A run of digits, spaces, dashes and a plus sign that has seven digits or more is a number, not a name. */
const LOOKS_LIKE_NUMBER = /^[+\d][\d\s\-().]*$/;

const cut = (s: string, max: number): string => Array.from(s).slice(0, max).join('');

/** The same cleaning as OutputEncoder.encode (hidden direction and control characters out, line breaks to spaces); a low layer may not import a component (rule G3), so it is written here too. */
const HIDDEN = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;
const clean = (v: unknown): string => (typeof v === 'string' ? v : '').replace(HIDDEN, '').replace(/[\r\n\u2028\u2029]+/g, ' ');

function firstNameOf(name: unknown): string {
  const whole = clean(name).trim();
  if (LOOKS_LIKE_NUMBER.test(whole) && whole.replace(/\D/g, '').length >= 7) return '';
  return cut(whole.split(/\s+/)[0] ?? '', NAME_MAX);
}

/**
 * Class RTM: ST-CUS03-012-FE-02 | US-CUS03-012 | none | criteria none of its own (platform controls apply)
 * @class GuideCardContext
 * In plain words: A small shared helper of the front end. Others use it: Build the data passed to the card: session, language, first name as plain text, tip text. The card shows
 * the name as text and subtitles are always on; no mobile number, full name or token is passed.
 * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01): the cleaning is the same; the card shows the text through it
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class GuideCardContext {
  /** GuideCardContext.build: the first name and the text are cleaned of control and direction characters (as OutputEncoder.encode does); markup stays characters and the card shows it as text. */
  build(input: GuideCardInput): GuideCardData {
    const text = typeof input?.text === 'string' ? cut(clean(input.text), TEXT_MAX) : '';
    const language = input?.language === 'hi' ? 'hi' : 'en';
    return Object.freeze({ firstName: firstNameOf(input?.name), language, text, subtitles: true as const });
  }
}
