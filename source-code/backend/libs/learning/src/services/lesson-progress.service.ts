/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/lesson-progress.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-004-BE-01
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-004-BE-01 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class LessonProgressService
 * @owasp A04 AC-SEC-CUS-06-05
 * @owasp A04 AC-SEC-CUS-06-06
 * Control (A04): A repeated save has no second effect [Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)]
 * Control (A04): A seen tip cannot be changed to an invalid state [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: it keeps a skipped tip 'not seen' and completes a stage only when every tip is seen. It checks the step (422 naming the field, nothing saved), moves the tip by the allowed steps only (skipped to seen is allowed, a seen tip never changes back, a repeat has no second effect), writes one row per tip inside the caller's transaction and then asks the stage to recalculate.
 * @dependencies TipStepPolicy.assertStep (ST-CUS03-004-BE-03); TipStateRepository.find (ST-CUS03-004-BE-04); TipStateRepository.upsert (ST-CUS03-004-BE-04); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); StageProgressService.refresh (ST-CUS03-002-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
import type { LessonView } from '../ports/lesson-reader.port.js';
import type { StageRefresh, StageRefreshInput } from '../ports/stage-state.port.js';
import type { TipStepPolicy } from '../policies/tip-step.policy.js';
import { TipTransitionTable } from '../policies/tip-transition.table.js';
import type { TipStateRepository } from '../repositories/tip-state/contract.js';
import type { TransitionCheck } from './stage-progress.service.js';

export interface LessonProgressDeps {
  readonly steps: Pick<TipStepPolicy, 'assertStep'>;
  readonly tips: Pick<TipStateRepository, 'find' | 'upsert'>;
  readonly transitions: TransitionCheck;
  readonly stages: { refresh(input: StageRefreshInput): Promise<StageRefresh> };
  /** The stage lock (StageProgressService.assertUnlocked): a step in a locked stage is refused before anything is written. */
  readonly locks?: { assertUnlocked(tenantId: string, customerId: string, stageId: string): Promise<void> };
  readonly now: () => number;
  readonly newId: () => string;
}

export class LessonProgressService {
  constructor(private readonly deps: LessonProgressDeps) {}

  /**
   * Applies one saved step to the tip: checks it, moves the tip state by the allowed steps only, writes the row and recalculates the stage. A tip already in the wanted state is
   * left as it is (no second effect); a seen tip asked to become skipped is refused by the status policy and stays seen. The state `done` of a finished lesson is kept as that tip seen.
   * It runs inside the transaction of the progress save, so a failed stage write undoes the tip write.
   */
  async applyStep(step: { readonly state: string; readonly tipIndex: number }, lesson: LessonView, who: { readonly tenantId: string; readonly customerId: string }): Promise<void> {
    if (typeof who?.tenantId !== 'string' || who.tenantId.trim() === '') throw new Error('LessonProgressService: the tenant is missing');
    if (typeof who.customerId !== 'string' || who.customerId.trim() === '') throw new Error('LessonProgressService: the customer is missing');
    this.deps.steps.assertStep(step, lesson);
    await this.deps.locks?.assertUnlocked(who.tenantId, who.customerId, lesson.stageId);
    const wanted = step.state === 'skipped' ? 'skipped' : 'seen';
    const stored = await this.deps.tips.find(who.tenantId, who.customerId, lesson.lessonId, step.tipIndex);
    const from = stored?.state ?? 'not_started';
    if (from !== wanted) {
      this.deps.transitions.assertAllowed(TipTransitionTable.TABLE, from, wanted);
      await this.deps.tips.upsert(who.tenantId, { id: stored?.id ?? this.deps.newId(), tenant_id: who.tenantId, customer_id: who.customerId, lesson_id: lesson.lessonId, tip_index: step.tipIndex, state: wanted, updated_at: new Date(this.deps.now()).toISOString() });
    }
    await this.deps.stages.refresh({ tenantId: who.tenantId, customerId: who.customerId, lessonId: lesson.lessonId });
  }
}
