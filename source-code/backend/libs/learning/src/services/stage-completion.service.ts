/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/stage-completion.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-006-BE-04
 * @story US-CUS03-006
 * @contract none
 * @slice 6  @action new  @kind service
 */
import { ProgrammeNotFoundException } from '../errors/programme-not-found.exception.js';
import { StageNotCompleteException } from '../errors/stage-not-complete.exception.js';
import type { ProgrammeSettingsPort } from '../ports/programme-settings.port.js';
import type { StageStateName, StageStatesInput, StageStates } from '../ports/stage-state.port.js';
import type { StageUnlockPolicy } from '../policies/stage-unlock.policy.js';
import type { StageState, StageStateRow } from '../models/stage-state.model.js';
import type { StageStateRepository } from '../repositories/stage-state/contract.js';
import type { StageProgressService, StageTipCounts, TransitionCheck } from './stage-progress.service.js';
import { StageTransitionTable } from '../policies/stage-transition.table.js';
import type { StageSummary, StageSummaryBuilder } from './stage-summary-builder.service.js';

/**
 * Class RTM: ST-CUS03-006-BE-04 | US-CUS03-006 | none | criteria none of its own (platform controls apply)
 * @class StageCompletionService
 * @owasp A04 AC-SEC-CUS-08-01
 * @owasp A04 AC-SEC-CUS-08-03
 * @owasp A09 AC-SEC-CUS-08-04
 * Control (A04): A stage not completed returns no completion and opens no next stage [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * Control (A04): Completion and unlock are saved together or not at all [Reuse TransactionHelper (LLD-EPIC-PLT-01)]
 * Control (A09): A completed stage writes an audit entry with who, what, when and result [Reuse AuditWriter (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: it tells what a finished stage means and opens the next one. It counts the tips seen (a skipped tip is not seen) and refuses a stage that is not complete with 409 (nothing is written). `summary` reads the summary of a complete stage; `complete` (called once when the last tip was just saved) saves the completion, opens the next stage when the unlock rules say so and writes one audit entry, all in one transaction, and then gives the summary. A stage that does not exist or is not the tenant's answers 404.
 * @dependencies StageProgressService.statesFor, tipCountsOf (ST-CUS03-002-BE-01); StageUnlockPolicy.openStages (ST-CUS03-002-BE-02); StageStateRepository.upsert (ST-CUS03-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); StageSummaryBuilder.build (ST-CUS03-006-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface CompletionAuditEvent {
  readonly kind: 'action';
  readonly what: string;
  readonly result: 'success';
  readonly actorId: string;
  readonly tenantId: string;
}

export interface StageCompletionDeps {
  readonly stages: Pick<StageProgressService, 'statesFor' | 'tipCountsOf'>;
  readonly settings: Pick<ProgrammeSettingsPort, 'read'>;
  readonly unlock: Pick<StageUnlockPolicy, 'openStages'>;
  readonly stageStates: Pick<StageStateRepository, 'find' | 'upsert'>;
  readonly transitions: TransitionCheck;
  /** TransactionHelper.run of the platform database library. */
  readonly transaction: { run<T>(work: (trx: never) => Promise<T>): Promise<T> };
  /** AuditWriter.record of the platform audit library. */
  readonly audit: { record(event: CompletionAuditEvent): Promise<unknown> };
  readonly summaries: Pick<StageSummaryBuilder, 'build'>;
  readonly now: () => number;
  readonly newId: () => string;
}

export interface StageCompletionInput {
  readonly tenantId: string;
  readonly customerId: string;
  readonly stageId: string;
  /** The first name for the assistant message; only when the caller asks for it. */
  readonly firstName?: string;
}

interface Checked {
  readonly counts: StageTipCounts;
  readonly states: StageStates;
  readonly unlockInOrder: boolean;
}

const need = (v: unknown, what: string): void => {
  if (typeof v !== 'string' || v.trim() === '') throw new Error(`StageCompletionService: the ${what} is missing`);
};
const ORDER: readonly StageStateName[] = ['locked', 'open', 'done'];

export class StageCompletionService {
  constructor(private readonly deps: StageCompletionDeps) {}

  /** The summary of a complete stage: the tips seen, the three stage states and the next step. A stage that is not complete is refused with 409 and nothing is written. */
  async summary(input: StageCompletionInput): Promise<StageSummary> {
    const checked = await this.check(input);
    return this.build(input, checked);
  }

  /** Saves the completion of a complete stage, opens the next stage and writes the audit entry in one transaction (all or nothing), then gives the summary. */
  async complete(input: StageCompletionInput): Promise<StageSummary> {
    const checked = await this.check(input);
    await this.deps.transaction.run(async () => {
      await this.finish(input, checked.states, checked.unlockInOrder);
      await this.deps.audit.record({ kind: 'action', what: `stage completed: ${input.stageId}`, result: 'success', actorId: input.customerId, tenantId: input.tenantId });
    });
    return this.build(input, { ...checked, states: await this.deps.stages.statesFor(this.read(input)) });
  }

  private read(input: StageCompletionInput): StageStatesInput {
    return { tenantId: input.tenantId, customerId: input.customerId, steps: [] };
  }

  /** The stage must be the tenant's, and complete: every counted tip seen, the stage done, and (with the unlock order kept) the stage before it done. */
  private async check(input: StageCompletionInput): Promise<Checked> {
    need(input?.tenantId, 'tenant');
    need(input.customerId, 'customer');
    need(input.stageId, 'stage');
    const counts = await this.deps.stages.tipCountsOf({ tenantId: input.tenantId, customerId: input.customerId, stageId: input.stageId });
    if (counts === undefined) throw new ProgrammeNotFoundException('stage is not one of the tenant');
    const states = await this.deps.stages.statesFor(this.read(input));
    const view = states.stages.find((s) => s.stageId === input.stageId);
    if (view === undefined) throw new ProgrammeNotFoundException('stage is not one of the tenant');
    const { unlockInOrder } = await this.deps.settings.read({ tenantId: input.tenantId });
    const index = states.stages.indexOf(view);
    const skipped = unlockInOrder && index > 0 && states.stages[index - 1]?.state !== 'done';
    if (view.state !== 'done' || skipped || counts.tipsTotal < 1 || counts.tipsSeen < counts.tipsTotal) throw new StageNotCompleteException(`${counts.tipsSeen} of ${counts.tipsTotal} tips seen`);
    return { counts, states, unlockInOrder };
  }

  private build(input: StageCompletionInput, checked: Checked): Promise<StageSummary> {
    const { counts, states } = checked;
    return this.deps.summaries.build({
      tenantId: input.tenantId, customerId: input.customerId, stageId: input.stageId, tipsSeen: counts.tipsSeen, tipsTotal: counts.tipsTotal,
      stages: states.stages.map((s) => ({ stageId: s.stageId, name: s.name, state: s.state })),
      ...(input.firstName === undefined ? {} : { firstName: input.firstName }),
    });
  }

  /** The two writes: the stage done, and the next stage open when the unlock rule says so. */
  private async finish(input: StageCompletionInput, states: StageStates, unlockInOrder: boolean): Promise<void> {
    await this.move(input, input.stageId, 'done');
    const ids = states.stages.map((s) => s.stageId);
    const next = ids[ids.indexOf(input.stageId) + 1];
    if (next === undefined) return;
    const doneIds = [...states.stages.filter((s) => s.state === 'done').map((s) => s.stageId), input.stageId];
    if (this.deps.unlock.openStages({ stageIds: ids, doneIds, unlockInOrder }).includes(next)) await this.move(input, next, 'open');
  }

  /** Moves the stage of the customer to `target` one allowed step at a time; a stage already there (or further) is left alone. */
  private async move(input: StageCompletionInput, stageId: string, target: StageStateName): Promise<void> {
    const row: StageState | undefined = await this.deps.stageStates.find(input.tenantId, input.customerId, stageId);
    let current: StageStateName = row?.state ?? 'locked';
    for (const step of ORDER.slice(ORDER.indexOf(current) + 1, ORDER.indexOf(target) + 1)) {
      this.deps.transitions.assertAllowed(StageTransitionTable.TABLE, current, step);
      current = step;
      const at = new Date(this.deps.now()).toISOString();
      const saved: StageStateRow = { id: row?.id ?? this.deps.newId(), tenant_id: input.tenantId, customer_id: input.customerId, stage_id: stageId, state: step, done_at: step === 'done' ? at : null, updated_at: at };
      await this.deps.stageStates.upsert(input.tenantId, saved);
    }
  }
}
