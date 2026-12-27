/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/lesson-response.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-03
 * @story US-CUS03-003
 * @contract API-PRG-03
 * @slice 3  @action new  @kind dto
 */
import type { OpenedTip, OpenedVehicle } from '../../services/lesson-open.service.js';

/**
 * Class RTM: ST-CUS03-003-BE-03 | US-CUS03-003 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class LessonResponseDto
 * In plain words: Names the fields of the answer of API-PRG-03: the lesson (id, stage, name, tip count, language, complete flag, reward link), each tip (number, kind, heading, text, language used, signed picture address and alternative text, AI flag, clip address, read-aloud flag, tip state, choices and explanation for items and scenes) and the vehicle part; and nothing else. `matches` is the check the transformer makes before anything leaves.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface LessonResponseData {
  readonly lessonId: string;
  readonly stageId: string;
  readonly name: string;
  readonly tipCount: number;
  readonly language: string;
  readonly complete: boolean;
  readonly rewardLink: string | null;
  readonly tips: readonly OpenedTip[];
  readonly vehicle: OpenedVehicle | null;
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));
const has = (v: Record<string, unknown>, keys: readonly string[]): boolean => keys.every((k) => k in v);
const text = (v: unknown): v is string => typeof v === 'string';
const orNull = (v: unknown): boolean => v === null || text(v);
const KINDS: readonly string[] = ['tip', 'myth_or_fact', 'fit_guide', 'isi_check', 'story_scene'];
const STATES: readonly string[] = ['seen', 'skipped', 'not_started'];

export class LessonResponseDto {
  static readonly FIELDS: readonly string[] = Object.freeze(['lessonId', 'stageId', 'name', 'tipCount', 'language', 'complete', 'rewardLink', 'tips', 'vehicle']);
  static readonly TIP_FIELDS: readonly string[] = Object.freeze(['index', 'kind', 'heading', 'text', 'usedLanguage', 'pictureAddress', 'pictureAlt', 'aiGenerated', 'clipAddress', 'readAloud', 'state', 'choices', 'explanation']);
  static readonly CHOICE_FIELDS: readonly string[] = Object.freeze(['choiceId', 'label', 'result']);
  static readonly VEHICLE_FIELDS: readonly string[] = Object.freeze(['general', 'reason', 'modelId', 'name', 'pictureId', 'points']);

  /** True when the answer holds exactly the fields of the contract (the optional ones only where they apply) and nothing else. */
  static matches(v: unknown): v is LessonResponseData {
    if (!isObject(v) || !only(v, LessonResponseDto.FIELDS) || !has(v, LessonResponseDto.FIELDS)) return false;
    if (![v.lessonId, v.stageId, v.name, v.language].every(text) || typeof v.tipCount !== 'number' || typeof v.complete !== 'boolean' || !orNull(v.rewardLink)) return false;
    if (!Array.isArray(v.tips) || !v.tips.every(LessonResponseDto.isTip)) return false;
    return v.vehicle === null || LessonResponseDto.isVehicle(v.vehicle);
  }

  private static isTip(t: unknown): boolean {
    if (!isObject(t) || !only(t, LessonResponseDto.TIP_FIELDS) || !has(t, LessonResponseDto.TIP_FIELDS.slice(0, 11))) return false;
    if (typeof t.index !== 'number' || !KINDS.includes(t.kind as string) || !text(t.heading) || !text(t.text) || !text(t.usedLanguage) || !orNull(t.pictureAddress) || !orNull(t.pictureAlt) || !orNull(t.clipAddress)) return false;
    if (typeof t.aiGenerated !== 'boolean' || typeof t.readAloud !== 'boolean' || !STATES.includes(t.state as string)) return false;
    if (t.explanation !== undefined && !text(t.explanation)) return false;
    return t.choices === undefined || (Array.isArray(t.choices) && t.choices.every((c) => isObject(c) && only(c, LessonResponseDto.CHOICE_FIELDS) && has(c, LessonResponseDto.CHOICE_FIELDS) && text(c.choiceId) && text(c.label) && text(c.result)));
  }

  private static isVehicle(x: unknown): boolean {
    if (!isObject(x) || !only(x, LessonResponseDto.VEHICLE_FIELDS) || !has(x, ['general', 'modelId', 'points'])) return false;
    if (typeof x.general !== 'boolean' || !orNull(x.modelId) || (x.reason !== undefined && x.reason !== 'none' && x.reason !== 'not-covered')) return false;
    if ((x.name !== undefined && !text(x.name)) || (x.pictureId !== undefined && !text(x.pictureId))) return false;
    return Array.isArray(x.points) && x.points.every((p) => isObject(p) && only(p, ['id', 'title', 'note']) && has(p, ['id', 'title', 'note']) && text(p.id) && text(p.title) && text(p.note));
  }
}
