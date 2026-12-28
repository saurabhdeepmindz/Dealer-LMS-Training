/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/lesson.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-FE-09
 * @story US-CUS03-009
 * @contract API-PRG-03
 * @slice 9  @action new  @kind api
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';

const BASE = '/api/customer/v1/programme/lessons';
const UNEXPECTED = (): ApiError => new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');

export type TipState = 'seen' | 'skipped' | 'not_started';
/** One tip as the screens use it (the choices and the explanation of other kinds of tip are not kept). */
export interface LessonTip {
  readonly index: number;
  readonly kind: string;
  readonly heading: string;
  readonly text: string;
  readonly usedLanguage: string;
  readonly pictureAddress: string | null;
  readonly pictureAlt: string | null;
  readonly aiGenerated: boolean;
  readonly clipAddress: string | null;
  readonly readAloud: boolean;
  readonly state: TipState;
}
export interface VehiclePoint { readonly id: string; readonly title: string; readonly note: string }
export interface LessonVehicle {
  readonly general: boolean;
  readonly reason?: 'none' | 'not-covered';
  readonly modelId: string | null;
  readonly name?: string;
  readonly pictureId?: string;
  readonly points: readonly VehiclePoint[];
}
export interface LessonView {
  readonly lessonId: string;
  readonly stageId: string;
  readonly name: string;
  readonly tipCount: number;
  readonly language: string;
  readonly complete: boolean;
  readonly rewardLink: string | null;
  readonly tips: readonly LessonTip[];
  readonly vehicle: LessonVehicle | null;
}
export interface LessonOptions { readonly modelId?: string; readonly language?: 'en' | 'hi' }

const LESSON_FIELDS: readonly string[] = ['lessonId', 'stageId', 'name', 'tipCount', 'language', 'complete', 'rewardLink', 'tips', 'vehicle'];
const TIP_FIELDS: readonly string[] = ['index', 'kind', 'heading', 'text', 'usedLanguage', 'pictureAddress', 'pictureAlt', 'aiGenerated', 'clipAddress', 'readAloud', 'state', 'choices', 'explanation'];
const TIP_REQUIRED: readonly string[] = TIP_FIELDS.slice(0, 11);
const VEHICLE_FIELDS: readonly string[] = ['general', 'reason', 'modelId', 'name', 'pictureId', 'points'];
const STATES: readonly string[] = ['seen', 'skipped', 'not_started'];

const rec = (v: unknown): Record<string, unknown> | null => (typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : null);
const text = (v: unknown): v is string => typeof v === 'string';
const orNull = (v: unknown): v is string | null => v === null || text(v);
const exact = (o: Record<string, unknown>, allowed: readonly string[], required: readonly string[]): boolean => Object.keys(o).every((k) => allowed.includes(k)) && required.every((k) => k in o);

function toTip(v: unknown): LessonTip {
  const t = rec(v);
  if (!t || !exact(t, TIP_FIELDS, TIP_REQUIRED)) throw UNEXPECTED();
  const good = typeof t.index === 'number' && text(t.kind) && text(t.heading) && text(t.text) && text(t.usedLanguage) && orNull(t.pictureAddress) && orNull(t.pictureAlt) && orNull(t.clipAddress)
    && typeof t.aiGenerated === 'boolean' && typeof t.readAloud === 'boolean' && STATES.includes(t.state as string);
  if (!good) throw UNEXPECTED();
  return { index: t.index as number, kind: t.kind as string, heading: t.heading as string, text: t.text as string, usedLanguage: t.usedLanguage as string, pictureAddress: t.pictureAddress as string | null, pictureAlt: t.pictureAlt as string | null, aiGenerated: t.aiGenerated as boolean, clipAddress: t.clipAddress as string | null, readAloud: t.readAloud as boolean, state: t.state as TipState };
}

function toPoint(v: unknown): VehiclePoint {
  const p = rec(v);
  if (!p || !exact(p, ['id', 'title', 'note'], ['id', 'title', 'note']) || !text(p.id) || !text(p.title) || !text(p.note)) throw UNEXPECTED();
  return { id: p.id, title: p.title, note: p.note };
}

function toVehicle(v: unknown): LessonVehicle | null {
  if (v === null) return null;
  const x = rec(v);
  if (!x || !exact(x, VEHICLE_FIELDS, ['general', 'modelId', 'points']) || typeof x.general !== 'boolean' || !orNull(x.modelId) || !Array.isArray(x.points)) throw UNEXPECTED();
  if (x.reason !== undefined && x.reason !== 'none' && x.reason !== 'not-covered') throw UNEXPECTED();
  if ((x.name !== undefined && !text(x.name)) || (x.pictureId !== undefined && !text(x.pictureId))) throw UNEXPECTED();
  return {
    general: x.general, modelId: x.modelId,
    ...(x.reason !== undefined ? { reason: x.reason } : {}), ...(x.name !== undefined ? { name: x.name as string } : {}), ...(x.pictureId !== undefined ? { pictureId: x.pictureId as string } : {}),
    points: x.points.map(toPoint),
  };
}

/** Only the fields of the contract are accepted; anything else on the answer, or a field of the wrong kind, is refused. */
function toLesson(data: unknown): LessonView {
  const d = rec(data);
  if (!d || !exact(d, LESSON_FIELDS, LESSON_FIELDS) || !Array.isArray(d.tips)) throw UNEXPECTED();
  if (![d.lessonId, d.stageId, d.name, d.language].every(text) || typeof d.tipCount !== 'number' || typeof d.complete !== 'boolean' || !orNull(d.rewardLink)) throw UNEXPECTED();
  return {
    lessonId: d.lessonId as string, stageId: d.stageId as string, name: d.name as string, tipCount: d.tipCount, language: d.language as string,
    complete: d.complete, rewardLink: d.rewardLink, tips: d.tips.map(toTip), vehicle: toVehicle(d.vehicle),
  };
}

/** The address of one lesson, with the id encoded (written once). */
export const lessonPath = (lessonId: string): string => `${BASE}/${encodeURIComponent(lessonId)}`;

/**
 * Class RTM: ST-CUS03-009-FE-09 | US-CUS03-009 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class LessonClient
 * In plain words: Client of one contract; it calls the shared client and maps the answer. It reads one lesson with its tips, pictures and alternative texts, keeps only the
 * fields of the contract and refuses an answer that is not a lesson. A refusal of the server (403 locked, 404 unknown, 422 bad input) is thrown as the standard error.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonClient {
  constructor(private readonly api: Pick<ApiClient, 'get'> = getApiClient()) {}

  /** LessonClient.getLesson: GET API-PRG-03 with the lesson id, and the model id and the language as query values when given. */
  async getLesson(lessonId: string, options: LessonOptions = {}): Promise<LessonView> {
    if (typeof lessonId !== 'string' || lessonId.trim() === '') throw new ApiError(422, 'VALIDATION_FAILED', 'Some details are not right.', [{ name: 'lessonId', message: 'Not valid.' }]);
    const query: Record<string, string> = {};
    if (options.modelId) query.modelId = options.modelId;
    if (options.language) query.language = options.language;
    return toLesson(await this.api.get<unknown>(lessonPath(lessonId), query));
  }
}
