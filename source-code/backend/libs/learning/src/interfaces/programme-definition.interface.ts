/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/interfaces/programme-definition.interface.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-07
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind service
 */
import { LATER_MODULE_KINDS } from './later-module.interface.js';
import type { LaterModuleKind } from './later-module.interface.js';

/** One part of a stage (a lesson of the stage); the name is tenant data. */
export interface ProgrammePart {
  readonly partId: string;
  readonly name: string;
  readonly order: number;
}

/** One stage of the programme: the same for every customer of the tenant, so it holds no customer state. */
export interface ProgrammeStage {
  readonly stageId: string;
  readonly name: string;
  readonly order: number;
  /** The time of the stage; optional because the contract lacks it (TBD-CUS03-01); the screen shows it only when present. */
  readonly minutes?: number;
  readonly hidden: boolean;
  readonly parts: readonly ProgrammePart[];
}

/**
 * Class RTM: ST-CUS03-001-BE-07 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeDefinition
 * In plain words: The programme as the customer API gives it: the published version, whether the stages unlock in order, the stages in the tenant's order with their
 * parts, and the later-phase modules the tenant has switched on (none in the MVP). It holds no customer state; the state of a stage is added by the progress read.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ProgrammeDefinition {
  readonly version: number;
  readonly unlockInOrder: boolean;
  readonly stages: readonly ProgrammeStage[];
  readonly modules: readonly LaterModuleKind[];
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const whole = (v: unknown, min: number): v is number => typeof v === 'number' && Number.isInteger(v) && v >= min;
const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

const isPart = (p: unknown): p is ProgrammePart => isObject(p) && only(p, ['partId', 'name', 'order']) && text(p.partId) && text(p.name) && whole(p.order, 1);

/** True when the value is a well-formed stage with its parts (no field outside the list, so no customer state). */
export function isProgrammeStage(s: unknown): s is ProgrammeStage {
  if (!isObject(s) || !only(s, ['stageId', 'name', 'order', 'minutes', 'hidden', 'parts'])) return false;
  if (!text(s.stageId) || !text(s.name) || !whole(s.order, 1) || typeof s.hidden !== 'boolean') return false;
  if (s.minutes !== undefined && !whole(s.minutes, 0)) return false;
  return Array.isArray(s.parts) && s.parts.every(isPart);
}

/** True when the value is a well-formed programme definition. */
export function isProgrammeDefinition(v: unknown): v is ProgrammeDefinition {
  if (!isObject(v) || !only(v, ['version', 'unlockInOrder', 'stages', 'modules'])) return false;
  if (!whole(v.version, 1) || typeof v.unlockInOrder !== 'boolean') return false;
  if (!Array.isArray(v.stages) || !v.stages.every(isProgrammeStage)) return false;
  return Array.isArray(v.modules) && v.modules.every((m: unknown) => LATER_MODULE_KINDS.includes(m as LaterModuleKind));
}
