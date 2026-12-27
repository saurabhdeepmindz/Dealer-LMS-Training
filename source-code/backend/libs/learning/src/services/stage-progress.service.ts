/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/stage-progress.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-002-BE-01
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-002-BE-01 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class StageProgressService
 * @owasp A02 AC-SEC-CUS-05-05
 * @owasp A07 AC-SEC-CUS-05-07
 * Control (A02): Stage state carries no personal field; browsers store nothing [Reuse NoStoreInterceptor (LLD-EPIC-PLT-01)]
 * Control (A07): An idle session ends and the next programme call is refused [Reuse SessionGuard, SessionEnd (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: it works out each stage's state, the next step and the unlock order from the tips the server holds. A stage is done only when every counted tip of every counted lesson is seen (a skipped tip never counts, a later-phase module that is not switched on is not counted); a done stage stays done; a failed lookup refuses and never opens a stage; the answer holds ids, names, states and counts only.
 * @dependencies ProgrammeSourcePort.readPublished (ST-CUS03-001-BE-08); TipStateRepository.listByStage (ST-CUS03-004-BE-04); StageUnlockPolicy.openStages (ST-CUS03-002-BE-02); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); TipStateRepository.listByLesson (ST-CUS03-004-BE-04); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); StageStateRepository.upsert (ST-CUS03-002-BE-06); StageUnlockPolicy.isOpen (ST-CUS03-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
import { PolicyLookupException } from '../errors/policy-lookup.exception.js';
import { StageLockedException } from '../errors/stage-locked.exception.js';
import type { LaterModuleKind } from '../interfaces/later-module.interface.js';
import type { ProgrammeStage } from '../interfaces/programme-definition.interface.js';
import type { LessonReaderPort, LessonView } from '../ports/lesson-reader.port.js';
import { isProgrammeSettings } from '../ports/programme-settings.port.js';
import type { ProgrammeSettings, ProgrammeSettingsPort } from '../ports/programme-settings.port.js';
import { isPublishedProgramme } from '../ports/programme-source.port.js';
import type { ProgrammeSourcePort } from '../ports/programme-source.port.js';
import type { NextStep, StageRefresh, StageRefreshInput, StageStateName, StageStates, StageStatesInput, StageView } from '../ports/stage-state.port.js';
import { StageTransitionTable } from '../policies/stage-transition.table.js';
import type { StageUnlockPolicy } from '../policies/stage-unlock.policy.js';
import type { StageStateRepository } from '../repositories/stage-state/contract.js';
import type { TipStateRepository } from '../repositories/tip-state/contract.js';
import type { NextStepPicker, PickerStage, PickerTip } from './next-step-picker.service.js';

/** What the service needs of StatusTransitionPolicy.assertAllowed (platform core library); the real class satisfies it. */
export interface TransitionCheck {
  assertAllowed(table: { readonly name: string; readonly allowed: Readonly<Record<string, readonly string[]>> }, from: string, to: string): void;
}

export interface StageProgressDeps {
  readonly source: Pick<ProgrammeSourcePort, 'readPublished'>;
  readonly settings: Pick<ProgrammeSettingsPort, 'read'>;
  readonly lessons: LessonReaderPort;
  readonly tips: Pick<TipStateRepository, 'listByStage'>;
  readonly stageStates: Pick<StageStateRepository, 'find' | 'listByCustomer' | 'upsert'>;
  readonly unlock: Pick<StageUnlockPolicy, 'openStages' | 'assertOpen'>;
  readonly transitions: TransitionCheck;
  readonly picker: Pick<NextStepPicker, 'pick'>;
  readonly now: () => number;
  readonly newId: () => string;
  /** Names the later-phase module kind of a part, or undefined for an ordinary lesson (owner epic stand-in). */
  readonly kindOfPart?: (partId: string) => LaterModuleKind | undefined;
}

/** The place of a stage in the tenant's order and the tips of the customer in it: the tips seen (a skipped tip is not seen) and all the counted tips. */
export interface StageTipCounts {
  readonly order: number;
  readonly tipsSeen: number;
  readonly tipsTotal: number;
}

interface Computed {
  readonly stage: ProgrammeStage;
  readonly state: StageStateName;
  readonly lessons: ReadonlyArray<{ lessonId: string; tips: PickerTip[] }>;
  readonly started: boolean;
}

const need = (v: string, what: string): void => {
  if (typeof v !== 'string' || v.trim() === '') throw new Error(`StageProgressService: the ${what} is missing`);
};

export class StageProgressService {
  constructor(private readonly deps: StageProgressDeps) {}

  /** The states of every visible stage, the counts and the next step, worked out from the tips the server holds (the saved steps given are not trusted). */
  async statesFor(input: StageStatesInput): Promise<StageStates> {
    need(input.tenantId, 'tenant');
    need(input.customerId, 'customer');
    const all = await this.compute(input.tenantId, input.customerId);
    const counted = all.flatMap((c) => c.lessons);
    const lessonsDone = counted.filter((l) => l.tips.every((t) => t === 'seen')).length;
    const stages: StageView[] = all.map((c) => ({ stageId: c.stage.stageId, name: c.stage.name, state: c.state, lessonsDone: c.lessons.filter((l) => l.tips.every((t) => t === 'seen')).length, lessonsTotal: c.lessons.length }));
    const picker: PickerStage[] = all.map((c) => ({ stageId: c.stage.stageId, state: c.state, lessons: c.lessons }));
    return {
      percent: counted.length === 0 ? 0 : Math.round((lessonsDone * 100) / counted.length),
      stagesStarted: all.filter((c) => c.started || c.state === 'done').length,
      stagesTotal: all.length,
      lessonsDone,
      lessonsTotal: counted.length,
      stages,
      next: this.deps.picker.pick(picker) as NextStep | null,
    };
  }

  /** The tips seen and the tips in one stage of one customer, with the place of the stage in the tenant order; nothing for a stage that is unknown or hidden. Later-phase modules that are switched off are not counted. */
  async tipCountsOf(input: { readonly tenantId: string; readonly customerId: string; readonly stageId: string }): Promise<StageTipCounts | undefined> {
    need(input.tenantId, 'tenant');
    need(input.customerId, 'customer');
    need(input.stageId, 'stage');
    const all = await this.compute(input.tenantId, input.customerId);
    const index = all.findIndex((c) => c.stage.stageId === input.stageId);
    if (index < 0) return undefined;
    const tips = (all[index] as Computed).lessons.flatMap((l) => l.tips);
    return { order: index + 1, tipsSeen: tips.filter((t) => t === 'seen').length, tipsTotal: tips.length };
  }

  /** Recalculates the stage of a saved lesson from the tips and moves the stage state one allowed step at a time; a done stage is left alone. Runs inside the caller's transaction. */
  async refresh(input: StageRefreshInput): Promise<StageRefresh> {
    need(input.tenantId, 'tenant');
    need(input.customerId, 'customer');
    const lesson = await this.deps.lessons.find({ tenantId: input.tenantId, lessonId: input.lessonId });
    if (lesson === undefined) throw new Error('StageProgressService: the lesson is not known');
    const row = await this.deps.stageStates.find(input.tenantId, input.customerId, lesson.stageId);
    if (row?.state === 'done') return { stageId: lesson.stageId, state: 'done' };
    const mine = (await this.compute(input.tenantId, input.customerId)).find((c) => c.stage.stageId === lesson.stageId);
    const target = mine?.state ?? 'locked';
    let current: StageStateName = row?.state ?? 'locked';
    for (const step of this.path(current, target)) {
      this.deps.transitions.assertAllowed(StageTransitionTable.TABLE, current, step);
      current = step;
      const at = new Date(this.deps.now()).toISOString();
      await this.deps.stageStates.upsert(input.tenantId, { id: row?.id ?? this.deps.newId(), tenant_id: input.tenantId, customer_id: input.customerId, stage_id: lesson.stageId, state: step, done_at: step === 'done' ? at : null, updated_at: at });
    }
    return { stageId: lesson.stageId, state: target };
  }

  /** Lets an unlocked stage through; refuses a locked one with the 403 refusal (written to the audit trail by the unlock policy). */
  async assertUnlocked(tenantId: string, customerId: string, stageId: string): Promise<void> {
    const states = await this.statesFor({ tenantId, customerId, steps: [] });
    if (states.stages.find((s) => s.stageId === stageId)?.state !== 'locked' && states.stages.some((s) => s.stageId === stageId)) return;
    await this.deps.unlock.assertOpen(tenantId, customerId, stageId);
    throw new StageLockedException();
  }

  private path(from: StageStateName, to: StageStateName): StageStateName[] {
    const order: StageStateName[] = ['locked', 'open', 'done'];
    return order.slice(order.indexOf(from) + 1, order.indexOf(to) + 1);
  }

  private async compute(tenantId: string, customerId: string): Promise<Computed[]> {
    const { programme, settings, rows } = await this.lookups(tenantId, customerId);
    const stages = programme.stages.filter((s) => !s.hidden).sort((a, b) => a.order - b.order);
    const lessonViews = new Map<string, LessonView>();
    for (const stage of stages) for (const part of stage.parts) {
      if (!this.counted(part.partId, settings)) continue;
      const view = await this.deps.lessons.find({ tenantId, lessonId: part.partId });
      if (view !== undefined) lessonViews.set(part.partId, view);
    }
    const tipRows = await this.read(() => this.deps.tips.listByStage(tenantId, customerId, [...lessonViews.keys()]));
    const built = stages.map((stage) => this.lessonsOf(stage, lessonViews, tipRows));
    const storedDone = new Set(rows.filter((r) => r.state === 'done').map((r) => r.stage_id));
    const storedOpen = new Set(rows.filter((r) => r.state === 'open').map((r) => r.stage_id));
    const doneIds = built.filter((b) => storedDone.has(b.stage.stageId) || (b.lessons.length > 0 && b.lessons.every((l) => l.tips.every((t) => t === 'seen')))).map((b) => b.stage.stageId);
    const open = new Set(this.deps.unlock.openStages({ stageIds: stages.map((s) => s.stageId), doneIds, unlockInOrder: settings.unlockInOrder }));
    return built.map((b) => ({ ...b, state: doneIds.includes(b.stage.stageId) ? 'done' : open.has(b.stage.stageId) || storedOpen.has(b.stage.stageId) ? 'open' : 'locked' }));
  }

  private lessonsOf(stage: ProgrammeStage, views: Map<string, LessonView>, tipRows: ReadonlyArray<{ lesson_id: string; tip_index: number; state: string }>): Omit<Computed, 'state'> {
    const lessons = [...stage.parts].sort((a, b) => a.order - b.order).filter((p) => views.has(p.partId)).map((p) => {
      const count = (views.get(p.partId) as LessonView).tipCount;
      const tips: PickerTip[] = Array.from({ length: count }, (_, i) => (tipRows.find((r) => r.lesson_id === p.partId && r.tip_index === i)?.state as PickerTip | undefined) ?? 'not_started');
      return { lessonId: p.partId, tips };
    });
    return { stage, lessons, started: lessons.some((l) => l.tips.some((t) => t !== 'not_started')) };
  }

  private counted(partId: string, settings: ProgrammeSettings): boolean {
    const kind = this.deps.kindOfPart?.(partId);
    return kind === undefined || settings.modulesOn.includes(kind);
  }

  private async lookups(tenantId: string, customerId: string) {
    const [programme, settings, rows] = await this.read(() => Promise.all([this.deps.source.readPublished({ tenantId }), this.deps.settings.read({ tenantId }), this.deps.stageStates.listByCustomer(tenantId, customerId)]));
    if (!isPublishedProgramme(programme) || !isProgrammeSettings(settings)) throw new PolicyLookupException();
    return { programme, settings, rows };
  }

  /** A lookup that fails never turns into an open stage: it is refused as a policy lookup failure. */
  private async read<T>(work: () => Promise<T>): Promise<T> {
    try {
      return await work();
    } catch {
      throw new PolicyLookupException();
    }
  }
}
