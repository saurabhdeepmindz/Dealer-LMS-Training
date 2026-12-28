/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/types/programme.types.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-12
 * @story US-CUS03-008
 * @contract none
 * @slice 8  @action new  @kind lib
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
export type { ProgressView, StageView, NextStep } from '@/features/programme/services/progress.service';

/** The three states a stage card is drawn in. */
export const STAGE_STATES = ['done', 'open', 'locked'] as const;
export type StageState = (typeof STAGE_STATES)[number];

/** One part (lesson) of a stage; the name is tenant data, never written in the code. */
export interface Part {
  readonly partId: string;
  readonly name: string;
  readonly order: number;
}

/** One stage of the programme: the same for every customer of the tenant, so no customer state is in it. */
export interface Stage {
  readonly stageId: string;
  readonly name: string;
  readonly order: number;
  /** The time of the stage; the screen shows it only when the server gives it (TBD-CUS03-01). */
  readonly minutes?: number;
  readonly hidden: boolean;
  readonly parts: readonly Part[];
}

/** The answer of API-PRG-01. */
export interface Programme {
  readonly version: number;
  readonly unlockInOrder: boolean;
  readonly stages: readonly Stage[];
  readonly modules: readonly string[];
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const whole = (v: unknown, min: number): v is number => typeof v === 'number' && Number.isInteger(v) && v >= min;

/** True when the value is a part with exactly the fields of the contract. */
export function isPart(v: unknown): v is Part {
  return isObject(v) && only(v, ['partId', 'name', 'order']) && text(v.partId) && text(v.name) && whole(v.order, 1);
}

/** True when the value is a stage with its parts and no field outside the list (so no customer state rides on it). */
export function isStage(v: unknown): v is Stage {
  if (!isObject(v) || !only(v, ['stageId', 'name', 'order', 'minutes', 'hidden', 'parts'])) return false;
  if (!text(v.stageId) || !text(v.name) || !whole(v.order, 1) || typeof v.hidden !== 'boolean') return false;
  if (v.minutes !== undefined && !whole(v.minutes, 0)) return false;
  return Array.isArray(v.parts) && v.parts.every(isPart);
}

/** True when the value is the programme of the contract. */
export function isProgramme(v: unknown): v is Programme {
  if (!isObject(v) || !only(v, ['version', 'unlockInOrder', 'stages', 'modules'])) return false;
  if (!whole(v.version, 0) || typeof v.unlockInOrder !== 'boolean') return false;
  return Array.isArray(v.modules) && v.modules.every((m) => typeof m === 'string') && Array.isArray(v.stages) && v.stages.every(isStage);
}

/**
 * One stage as the home screen draws it: the tenant's name and parts, its state, its number in the list and, when the customer may open it, the address of the lesson it
 * opens (a locked stage has no address, so no lesson of it can be reached from the screen). Made from the programme and the progress by buildHomeModel.
 */
export interface StageItem {
  readonly stageId: string;
  readonly number: number;
  readonly name: string;
  readonly parts: readonly string[];
  readonly minutes?: number;
  readonly state: StageState;
  readonly percent: number;
  readonly href?: string;
  /** The name of the stage that must be finished first (only for a locked stage). */
  readonly blockedBy?: string;
}

/**
 * What the primary button of the home screen does, worked out from the server answer: open a lesson (start the first one or continue the next one), open a stage, or, when every
 * stage is done, open the certificate and offer the quiz again. The lesson id always comes from the server answer; the screen only fills it into the address.
 */
export type NextStepView =
  | { readonly kind: 'lesson'; readonly mode: 'start' | 'continue'; readonly href: string; readonly lessonName: string }
  | { readonly kind: 'stage'; readonly href: string; readonly stageName: string }
  | { readonly kind: 'finished'; readonly certificateHref: string; readonly quizHref: string }
  | { readonly kind: 'none' };
