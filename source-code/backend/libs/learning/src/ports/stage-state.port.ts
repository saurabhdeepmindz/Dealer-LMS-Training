/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/stage-state.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-06
 * @story US-CUS02-004
 * @contract API-PRG-02, API-PRG-04
 * @slice 4  @action new  @kind port
 */
export type StageStateName = 'locked' | 'open' | 'done';

/** One step a customer saved, as the progress table holds it (the stage rules of the owner epic read these). */
export interface SavedStep {
  readonly lessonId: string;
  readonly state: 'seen' | 'skipped' | 'done';
  readonly tipIndex: number;
}

export interface StageStatesInput {
  /** The tenant of the verified session. */
  readonly tenantId: string;
  /** The customer of the verified session. */
  readonly customerId: string;
  /** The steps saved for this customer inside the tenant. */
  readonly steps: readonly SavedStep[];
}

export interface StageView {
  readonly stageId: string;
  readonly name: string;
  readonly state: StageStateName;
  readonly lessonsDone: number;
  readonly lessonsTotal: number;
}

export interface NextStep {
  readonly stageId: string;
  readonly lessonId: string;
  readonly tipIndex: number;
}

/** The answer of statesFor: the percent, the counts, each stage and the next step (null when everything is done). */
export interface StageStates {
  readonly percent: number;
  readonly stagesStarted: number;
  readonly stagesTotal: number;
  readonly lessonsDone: number;
  readonly lessonsTotal: number;
  readonly stages: readonly StageView[];
  readonly next: NextStep | null;
}

export interface StageRefreshInput {
  readonly tenantId: string;
  readonly customerId: string;
  readonly lessonId: string;
}

/** The answer of refresh: the stage of the lesson and its state after the step was saved. */
export interface StageRefresh {
  readonly stageId: string;
  readonly state: StageStateName;
}

const NAMES: readonly string[] = ['locked', 'open', 'done'];
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const count = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;
const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));

const isStage = (v: unknown): v is StageView => {
  const s = v as StageView;
  return typeof v === 'object' && v !== null && only(s, ['stageId', 'name', 'state', 'lessonsDone', 'lessonsTotal']) && text(s.stageId) && typeof s.name === 'string' && NAMES.includes(s.state) && count(s.lessonsDone) && count(s.lessonsTotal) && s.lessonsDone <= s.lessonsTotal;
};
const isNext = (v: unknown): v is NextStep | null => v === null || (typeof v === 'object' && (only(v as object, ['stageId', 'lessonId', 'tipIndex'])) && text((v as NextStep).stageId) && text((v as NextStep).lessonId) && count((v as NextStep).tipIndex));

/** True when the owner epic gave a well-formed answer for statesFor; the progress service refuses anything else. */
export const isStageStates = (v: unknown): v is StageStates => {
  const s = v as StageStates;
  return typeof v === 'object' && v !== null && only(s, ['percent', 'stagesStarted', 'stagesTotal', 'lessonsDone', 'lessonsTotal', 'stages', 'next'])
    && count(s.percent) && s.percent <= 100 && count(s.stagesStarted) && count(s.stagesTotal) && count(s.lessonsDone) && count(s.lessonsTotal)
    && Array.isArray(s.stages) && s.stages.every(isStage) && isNext(s.next);
};

/** True when the owner epic gave a well-formed answer for refresh. */
export const isStageRefresh = (v: unknown): v is StageRefresh => {
  const s = v as StageRefresh;
  return typeof v === 'object' && v !== null && only(s, ['stageId', 'state']) && text(s.stageId) && NAMES.includes(s.state);
};

/**
 * Class RTM: ST-CUS02-004-BE-06 | US-CUS02-004 | API-PRG-02, API-PRG-04 | criteria none of its own (platform controls apply)
 * @class StageStatePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by
 * StageProgressService of EPIC-CUS-03 (written); the read calls statesFor, the save calls refresh. `InMemoryStageState` is the stand-in until then; the guards above
 * check what comes back.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface StageStatePort {
  /** The stage states, percent and next step of a customer, computed from the saved steps; the stage rules belong to the owner epic. */
  statesFor(input: StageStatesInput): Promise<StageStates>;
  /** Re-computes the stage of a lesson after a step was saved, in the same transaction as the step. */
  refresh(input: StageRefreshInput): Promise<StageRefresh>;
}
