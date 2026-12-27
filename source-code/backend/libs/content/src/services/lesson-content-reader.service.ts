/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/services/lesson-content-reader.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-06
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind service
 */
import { isPublishedLessonContent } from '../ports/lesson-source.port.js';
import type { PublishedLessonContent, PublishedLessonSourcePort, PublishedTip, TipKind } from '../ports/lesson-source.port.js';
import type { SignedAddress } from '../ports/media-address.port.js';
import type { LessonMediaAddressResolver } from './lesson-media-address.service.js';
import type { TipLanguagePicker } from './tip-language-picker.service.js';

/**
 * Class RTM: ST-CUS03-003-BE-06 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class LessonContentReader
 * @owasp A02 AC-SEC-CUS-03-X-04
 * Control (A02): No new personal data field is added; only stage, lesson state, model and language are kept [Reuse SensitiveFieldList, MaskedLogger (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: it reads the published lesson of the tenant through PublishedLessonSourcePort and gives its tips in the customer's language: the text in that language or in the tenant's default language, each picture with a signed address, its alternative text and the AI flag, each clip as an address or (when there is none, it is not available, or clips are off in the first version) as text to be read aloud, the helmet items and family story scenes with their choices and results, and the reward link when the tenant has one. The answer holds only the fields of the lesson: no checksum, no file id and no personal field.
 * @dependencies PublishedLessonSourcePort.readPublished (ST-CUS03-003-BE-09); TipLanguagePicker.pick (ST-CUS03-003-BE-08); LessonMediaAddressResolver.resolve (ST-CUS03-003-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ContentChoice {
  readonly choiceId: string;
  readonly label: string;
  readonly result: string;
}

export interface ContentTip {
  readonly index: number;
  readonly kind: TipKind;
  readonly heading: string;
  readonly text: string;
  /** The language the text is in (the default language when the customer's language has no text). */
  readonly usedLanguage: string;
  readonly pictureAddress: string | null;
  readonly pictureAlt: string | null;
  /** True when the screen must show the label 'AI-generated picture'. */
  readonly aiGenerated: boolean;
  readonly clipAddress: string | null;
  /** True when there is no clip to play: the screen reads the text aloud instead. */
  readonly readAloud: boolean;
  readonly choices?: readonly ContentChoice[];
  readonly explanation?: string;
}

export interface LessonContent {
  readonly lessonId: string;
  readonly stageId: string;
  readonly name: string;
  readonly tipCount: number;
  /** True when the lesson shows the vehicle module. */
  readonly vehicle: boolean;
  /** The reward link of the child-helmet offer; null when the lesson has no family story or the tenant has no offer. */
  readonly rewardLink: string | null;
  readonly tips: readonly ContentTip[];
}

export interface LessonContentInput {
  readonly tenantId: string;
  readonly lessonId: string;
  readonly language: string;
}

export interface LessonContentDeps {
  readonly source: PublishedLessonSourcePort;
  readonly picker: Pick<TipLanguagePicker, 'pick'>;
  readonly media: Pick<LessonMediaAddressResolver, 'resolve'>;
  /** Clips are not part of the first version: when false (the default) no clip address is given and the text is read aloud. */
  readonly clips?: boolean;
}

const LANGUAGE = /^[a-z]{2}(-[A-Za-z]{2})?$/;
const WORD = /^[A-Za-z0-9_-]{1,64}$/;

export class LessonContentReader {
  constructor(private readonly deps: LessonContentDeps) {}

  /** The published lesson of the tenant in the customer's language, or undefined when there is none (unknown, not published, another tenant's). */
  async readForLanguage(input: LessonContentInput): Promise<LessonContent | undefined> {
    if (typeof input?.tenantId !== 'string' || input.tenantId.trim() === '') throw new Error('LessonContentReader: the tenant is missing');
    if (typeof input.lessonId !== 'string' || !WORD.test(input.lessonId)) throw new Error('LessonContentReader: the lesson id is not valid');
    if (typeof input.language !== 'string' || !LANGUAGE.test(input.language)) throw new Error('LessonContentReader: the language is not a language code');
    const lesson = await this.deps.source.readPublished({ tenantId: input.tenantId, lessonId: input.lessonId });
    if (lesson === undefined) return undefined;
    if (!isPublishedLessonContent(lesson) || lesson.lessonId !== input.lessonId) throw new Error('LessonContentReader: the source answered something else than the contract says');
    const addresses = await this.deps.media.resolve({ tenantId: input.tenantId, files: this.files(lesson) });
    const tips = lesson.tips.map((t) => this.tip(t, input.language, lesson.defaultLanguage, addresses));
    const story = lesson.tips.some((t) => t.kind === 'story_scene');
    return { lessonId: lesson.lessonId, stageId: lesson.stageId, name: lesson.name, tipCount: tips.length, vehicle: lesson.vehicle, rewardLink: story && lesson.rewardLink !== undefined ? lesson.rewardLink : null, tips };
  }

  private files(lesson: PublishedLessonContent): Array<{ fileId: string; checksum: string }> {
    const files: Array<{ fileId: string; checksum: string }> = [];
    for (const t of lesson.tips) {
      if (t.picture) files.push({ fileId: t.picture.fileId, checksum: t.picture.checksum });
      if (this.deps.clips === true && t.clip) files.push({ fileId: t.clip.fileId, checksum: t.clip.checksum });
    }
    return files;
  }

  private tip(t: PublishedTip, language: string, fallback: string, addresses: Map<string, SignedAddress | null>): ContentTip {
    const pick = (texts: PublishedTip['heading']) => this.deps.picker.pick(texts, language, fallback);
    const text = pick(t.text);
    const clip = this.deps.clips === true && t.clip ? (addresses.get(t.clip.fileId)?.address ?? null) : null;
    return {
      index: t.index, kind: t.kind, heading: pick(t.heading).text, text: text.text, usedLanguage: text.usedLanguage,
      pictureAddress: t.picture ? (addresses.get(t.picture.fileId)?.address ?? null) : null,
      pictureAlt: t.picture ? pick(t.picture.alt).text : null,
      aiGenerated: t.picture?.aiGenerated === true, clipAddress: clip, readAloud: clip === null,
      ...(t.choices ? { choices: t.choices.map((c) => ({ choiceId: c.choiceId, label: pick(c.label).text, result: pick(c.result).text })) } : {}),
      ...(t.explanation ? { explanation: pick(t.explanation).text } : {}),
    };
  }
}
