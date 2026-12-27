/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/lesson-source.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-09
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind port
 */
/**
 * Class RTM: ST-CUS03-003-BE-09 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class PublishedLessonSourcePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over PublishedLessonReader.openPublished of EPIC-CNT-01; tests use InMemoryLessonSource. It gives one published lesson of the tenant with its tips; the shape and the content rules (alternative text of every picture, the helmet items, the family story scenes) are checked by `isPublishedLessonContent`, which the reader uses to fail closed on any other answer.
 * @dependencies InMemoryLessonSource (ST-CUS03-003-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */

/** A text in each language it exists in (language code to text). */
export type LocalText = Readonly<Record<string, string>>;

export type TipKind = 'tip' | 'myth_or_fact' | 'fit_guide' | 'isi_check' | 'story_scene';

export interface PublishedPicture {
  readonly fileId: string;
  /** The SHA-256 value (64 lower-case hex characters) of the file as it was published. */
  readonly checksum: string;
  readonly alt: LocalText;
  /** True when the picture was made by AI; the screen then shows the label 'AI-generated picture'. */
  readonly aiGenerated: boolean;
}

export interface PublishedClip {
  readonly fileId: string;
  readonly checksum: string;
}

/** One choice of a helmet item or a story scene: the button text and the text it leads to. */
export interface PublishedChoice {
  readonly choiceId: string;
  readonly label: LocalText;
  readonly result: LocalText;
}

export interface PublishedTip {
  /** The tip number, from 0, in order. */
  readonly index: number;
  readonly kind: TipKind;
  readonly heading: LocalText;
  readonly text: LocalText;
  readonly picture?: PublishedPicture;
  readonly clip?: PublishedClip;
  /** Two or three choices: only for a myth-or-fact item, an ISI item and a story scene. */
  readonly choices?: readonly PublishedChoice[];
  /** The short explanation given after a choice: for a myth-or-fact item and an ISI item. */
  readonly explanation?: LocalText;
}

export interface PublishedLessonContent {
  readonly lessonId: string;
  readonly stageId: string;
  readonly name: string;
  /** The tenant's default language: every heading and text has a text in it. */
  readonly defaultLanguage: string;
  /** True when the lesson shows the vehicle module (model picture and points). */
  readonly vehicle: boolean;
  /** The reward link of the child-helmet offer, shown when the family story ends; absent when the tenant has no offer. */
  readonly rewardLink?: string;
  readonly tips: readonly PublishedTip[];
}

export interface PublishedLessonInput {
  /** The tenant of the verified session: a lesson of another tenant is never found. */
  readonly tenantId: string;
  readonly lessonId: string;
}

const LANGUAGE = /^[a-z]{2}(-[A-Za-z]{2})?$/;
const WORD = /^[A-Za-z0-9_-]{1,64}$/;
const SHA256 = /^[0-9a-f]{64}$/;
const LINK = /^https:\/\/[A-Za-z0-9.-]+(:[0-9]{1,5})?(\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]*)?(\?[A-Za-z0-9._~!$&'()*+,;=:@%/?-]*)?$/;
const KINDS: readonly string[] = ['tip', 'myth_or_fact', 'fit_guide', 'isi_check', 'story_scene'];

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const isLocal = (v: unknown): v is LocalText => isObject(v) && Object.keys(v).every((k) => LANGUAGE.test(k)) && Object.values(v).every((t) => typeof t === 'string');
const hasText = (v: unknown, language: string): boolean => isLocal(v) && text((v as LocalText)[language]);
const hasAnyText = (v: unknown): boolean => isLocal(v) && Object.values(v).some(text);

const isPicture = (v: unknown): v is PublishedPicture =>
  isObject(v) && only(v, ['fileId', 'checksum', 'alt', 'aiGenerated']) && typeof v.fileId === 'string' && WORD.test(v.fileId) && typeof v.checksum === 'string' && SHA256.test(v.checksum) && hasAnyText(v.alt) && typeof v.aiGenerated === 'boolean';
const isClip = (v: unknown): v is PublishedClip => isObject(v) && only(v, ['fileId', 'checksum']) && typeof v.fileId === 'string' && WORD.test(v.fileId) && typeof v.checksum === 'string' && SHA256.test(v.checksum);
const isChoice = (v: unknown): v is PublishedChoice => isObject(v) && only(v, ['choiceId', 'label', 'result']) && typeof v.choiceId === 'string' && WORD.test(v.choiceId) && hasAnyText(v.label) && hasAnyText(v.result);

const isChoiceList = (v: unknown): boolean => Array.isArray(v) && (v.length === 2 || v.length === 3) && v.every(isChoice) && new Set(v.map((c: PublishedChoice) => c.choiceId)).size === v.length;

/** The content rules of one tip by kind: a plain tip has no choices; a helmet item has a picture, choices and an explanation; a fit guide has a picture; a story scene has a picture and choices. */
const kindRules = (t: Record<string, unknown>): boolean => {
  const choices = t.choices !== undefined;
  const explained = t.explanation !== undefined;
  switch (t.kind) {
    case 'tip': return !choices && !explained;
    case 'fit_guide': return t.picture !== undefined && !choices && !explained;
    case 'myth_or_fact':
    case 'isi_check': return t.picture !== undefined && isChoiceList(t.choices) && hasAnyText(t.explanation);
    default: return t.picture !== undefined && isChoiceList(t.choices) && !explained;
  }
};

const isTip = (v: unknown, i: number, language: string): v is PublishedTip =>
  isObject(v) && only(v, ['index', 'kind', 'heading', 'text', 'picture', 'clip', 'choices', 'explanation']) && v.index === i && typeof v.kind === 'string' && KINDS.includes(v.kind)
  && hasText(v.heading, language) && hasText(v.text, language) && (v.picture === undefined || isPicture(v.picture)) && (v.clip === undefined || isClip(v.clip)) && kindRules(v);

/** True when the value is a published lesson in the shape of the contract and follows the content rules; the reader refuses anything else. */
export const isPublishedLessonContent = (v: unknown): v is PublishedLessonContent => {
  if (!isObject(v) || !only(v, ['lessonId', 'stageId', 'name', 'defaultLanguage', 'vehicle', 'rewardLink', 'tips'])) return false;
  if (!text(v.lessonId) || !text(v.stageId) || !text(v.name) || typeof v.defaultLanguage !== 'string' || !LANGUAGE.test(v.defaultLanguage) || typeof v.vehicle !== 'boolean') return false;
  if (v.rewardLink !== undefined && !(typeof v.rewardLink === 'string' && LINK.test(v.rewardLink))) return false;
  const language = v.defaultLanguage;
  return Array.isArray(v.tips) && v.tips.length >= 1 && v.tips.every((t, i) => isTip(t, i, language));
};

export interface PublishedLessonSourcePort {
  /** The published lesson of this tenant with its tips, or undefined when there is none (unknown, not published, or a lesson of another tenant). */
  readPublished(input: PublishedLessonInput): Promise<PublishedLessonContent | undefined>;
}
