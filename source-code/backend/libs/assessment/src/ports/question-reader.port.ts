/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/question-reader.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-06
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/** The vehicle types a quiz may draw from, as the tenant's settings name them. */
export type VehicleTypes = readonly string[];

/** One question at one version: the pair an attempt stores. */
export interface QuestionRef {
  readonly questionId: string;
  readonly version: number;
}

/** A question that may be drawn, with the lesson it belongs to. */
export interface DrawableQuestion extends QuestionRef {
  readonly lessonId: string;
}

/** A question as the customer sees it: text and three options; it never has the right option. */
export interface QuestionView extends DrawableQuestion {
  readonly text: string;
  readonly options: readonly [string, string, string];
  readonly pictureId: string | null;
}

/** The right option of one question version; only ScoringService reads it. */
export interface QuestionKey extends QuestionRef {
  readonly rightOption: 1 | 2 | 3;
}

/**
 * Class RTM: ST-CUS06-005-BE-06 | US-CUS06-005 | none | criteria AC-SEC-CUS-06-X-04
 * @class QuestionReaderPort
 * In plain words: The door to the question bank, which another epic builds. This epic only calls it. Bound by PublishedQuestionAdapter; only ScoringService calls keysFor.
 * @dependencies PublishedQuestionAdapter (ST-CUS06-005-BE-07); ScoringService (ST-CUS06-005-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface QuestionReaderPort {
  /** How many published questions of the allowed vehicle types the tenant has. */
  count(tenantId: string, vehicleTypes: VehicleTypes): Promise<number>;

  /** The published questions that may be drawn for the tenant, the vehicle types and the customer's language. */
  drawable(tenantId: string, vehicleTypes: VehicleTypes, language: string): Promise<DrawableQuestion[]>;

  /** Text and options of the given question versions in the language; no right option. */
  byVersions(tenantId: string, refs: readonly QuestionRef[], language: string): Promise<QuestionView[]>;

  /** The right option of each given question version: the one place the key is read. */
  keysFor(tenantId: string, refs: readonly QuestionRef[]): Promise<QuestionKey[]>;
}

export const QUESTION_READER_METHODS = ['count', 'drawable', 'byVersions', 'keysFor'] as const;

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const obj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

export const isQuestionRef = (v: unknown): v is QuestionRef => obj(v) && text(v.questionId) && Number.isInteger(v.version) && (v.version as number) >= 1;

export const isDrawableQuestion = (v: unknown): v is DrawableQuestion => isQuestionRef(v) && text((v as unknown as Record<string, unknown>).lessonId);

export const isQuestionView = (v: unknown): v is QuestionView => {
  if (!isDrawableQuestion(v)) return false;
  const o = v as unknown as Record<string, unknown>;
  const picture = o.pictureId === null || o.pictureId === undefined || text(o.pictureId);
  return text(o.text) && Array.isArray(o.options) && o.options.length === 3 && o.options.every(text) && picture && !('rightOption' in o);
};

export const isQuestionKey = (v: unknown): v is QuestionKey => isQuestionRef(v) && [1, 2, 3].includes((v as unknown as Record<string, unknown>).rightOption as number);

export const isQuestionReaderPort = (v: unknown): v is QuestionReaderPort => obj(v) && QUESTION_READER_METHODS.every((m) => typeof v[m] === 'function');
