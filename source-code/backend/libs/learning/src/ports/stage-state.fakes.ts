/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/stage-state.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-07
 * @story US-CUS02-004
 * @contract none (test)
 * @slice 4  @action new  @kind fake
 */
import type { NextStep, SavedStep, StageRefresh, StageRefreshInput, StageStateName, StageStatePort, StageStates, StageStatesInput, StageView } from './stage-state.port.js';

/** One stage the stand-in knows: its lessons in order. */
export interface SeededStage {
  readonly stageId: string;
  readonly name: string;
  readonly lessonIds: readonly string[];
}

/**
 * Class RTM: ST-CUS02-004-BE-07 | US-CUS02-004 | none (test) | criteria none of its own (platform controls apply)
 * @class InMemoryStageState
 * In plain words: A stand-in for StageStatePort, used by tests until the stage service of EPIC-CUS-03 exists. It knows the stages given to `seed` per tenant and
 * computes the states as a simple rule (a stage is done when all its lessons are done, open when it is the first or the one before is done, locked otherwise); the
 * real stage rules belong to the owner epic. `failNext` makes the next call fail once; `refreshed` lists the refresh calls.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryStageState implements StageStatePort {
  readonly refreshed: StageRefreshInput[] = [];
  private readonly stages = new Map<string, readonly SeededStage[]>();
  private failure: Error | undefined;

  /** Fills the stand-in with the stages of a tenant. */
  seed(tenantId: string, stages: readonly SeededStage[]): void {
    this.stages.set(tenantId, stages);
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  async statesFor(input: StageStatesInput): Promise<StageStates> {
    this.throwIfTold();
    const stages = this.stages.get(input.tenantId) ?? [];
    const done = new Set(input.steps.filter((s) => s.state === 'done').map((s) => s.lessonId));
    const views = this.viewsOf(stages, done);
    const lessonsTotal = stages.reduce((n, s) => n + s.lessonIds.length, 0);
    const lessonsDone = views.reduce((n, v) => n + v.lessonsDone, 0);
    const known = new Set(stages.flatMap((s) => s.lessonIds));
    const started = stages.filter((s) => input.steps.some((st) => s.lessonIds.includes(st.lessonId) && known.has(st.lessonId))).length;
    return { percent: lessonsTotal === 0 ? 0 : Math.round((lessonsDone / lessonsTotal) * 100), stagesStarted: started, stagesTotal: stages.length, lessonsDone, lessonsTotal, stages: views, next: this.nextOf(stages, done, input.steps) };
  }

  async refresh(input: StageRefreshInput): Promise<StageRefresh> {
    this.throwIfTold();
    const stages = this.stages.get(input.tenantId) ?? [];
    const at = stages.findIndex((s) => s.lessonIds.includes(input.lessonId));
    if (at < 0) throw new Error('InMemoryStageState: the lesson is not known in this tenant');
    this.refreshed.push({ ...input });
    const state = this.viewsOf(stages, new Set())[at]?.state as StageStateName;
    return { stageId: (stages[at] as SeededStage).stageId, state };
  }

  private throwIfTold(): void {
    if (!this.failure) return;
    const error = this.failure;
    this.failure = undefined;
    throw error;
  }

  private viewsOf(stages: readonly SeededStage[], done: ReadonlySet<string>): StageView[] {
    let previousDone = true;
    return stages.map((s) => {
      const lessonsDone = s.lessonIds.filter((l) => done.has(l)).length;
      const complete = s.lessonIds.length > 0 && lessonsDone === s.lessonIds.length;
      const state: StageStateName = complete ? 'done' : previousDone ? 'open' : 'locked';
      previousDone = complete;
      return { stageId: s.stageId, name: s.name, state, lessonsDone, lessonsTotal: s.lessonIds.length };
    });
  }

  private nextOf(stages: readonly SeededStage[], done: ReadonlySet<string>, steps: readonly SavedStep[]): NextStep | null {
    for (const s of stages) {
      const lessonId = s.lessonIds.find((l) => !done.has(l));
      if (lessonId !== undefined) return { stageId: s.stageId, lessonId, tipIndex: steps.find((st) => st.lessonId === lessonId)?.tipIndex ?? 0 };
    }
    return null;
  }
}
