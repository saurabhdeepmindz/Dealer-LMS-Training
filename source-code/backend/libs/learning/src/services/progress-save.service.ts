/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/services/progress-save.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-005-BE-04
 * @story US-CUS02-005
 * @contract API-PRG-04
 * @slice 5  @action new  @kind service
 */
import { BaseException } from '@libs/common';
import { isLessonView } from '../ports/lesson-reader.port.js';
import type { LessonReaderPort, LessonView } from '../ports/lesson-reader.port.js';
import { isStageRefresh } from '../ports/stage-state.port.js';
import type { StageStateName, StageStatePort } from '../ports/stage-state.port.js';
import type { LaterWinsPolicy } from '../policies/later-wins.policy.js';
import type { ProgressRepository } from '../repositories/progress/contract.js';

/** The tip rules of the lesson (the stand-in for `LessonProgressService.applyStep` of EPIC-CUS-03): refuses a wrong tip number by naming the field. */
export interface LessonStepRules {
  applyStep(step: { readonly state: string; readonly tipIndex: number }, lesson: LessonView, who?: { readonly tenantId: string; readonly customerId: string }): void | Promise<void>;
}

export interface ProgressSaveDeps {
  /** TenantContext: the tenant of the verified session. */
  readonly tenant: { requireTenant(): string };
  readonly lessons: Pick<LessonReaderPort, 'find'>;
  /** TransactionHelper.run: the step and the stage state are one unit of work. */
  readonly transaction: { run<T>(work: () => Promise<T>): Promise<T> };
  readonly progress: Pick<ProgressRepository, 'findForUpdate' | 'upsertStep'>;
  readonly rules: Pick<LaterWinsPolicy, 'resolve'>;
  readonly stages: Pick<StageStatePort, 'refresh'>;
  /** The tip rules; without it the tip number must lie inside the lesson. */
  readonly steps?: LessonStepRules;
  /** The clock (milliseconds), given so that tests fix the time. */
  readonly now: () => number;
  readonly newId: () => string;
}

/** What the screen sends for one finished step; the customer is the one the guard gives, never a request field. */
export interface ProgressSaveInput {
  readonly customerId: string;
  readonly lessonId: string;
  readonly state: 'seen' | 'skipped' | 'done';
  readonly tipIndex?: number;
}

/** The answer of API-PRG-04 before it is shaped. */
export interface ProgressSaved {
  readonly lessonId: string;
  readonly state: 'seen' | 'skipped' | 'done';
  readonly tipIndex: number;
  readonly savedAt: string;
  readonly stageState: StageStateName;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const STATES: readonly string[] = ['seen', 'skipped', 'done'];
/** The standard validation failure (the same code, status and message as the platform ValidationFailedException; a lower layer may not import the core layer). */
const issue = (field: string, message: string): BaseException => new BaseException('VALIDATION_FAILED', 'Some fields are not valid.', 422, [{ field, message }]);

/** The default tip rule: the tip the customer reached must be a tip of the lesson. */
export const DEFAULT_STEP_RULES: LessonStepRules = {
  applyStep(step, lesson) {
    if (step.tipIndex >= lesson.tipCount) throw issue('tipIndex', `The tip number must be less than ${lesson.tipCount}.`);
  },
};

/**
 * Class RTM: ST-CUS02-005-BE-04 | US-CUS02-005 | API-PRG-04 | criteria AC-SEC-CUS-02-X-02, AC-SEC-CUS-02-X-05
 * @class ProgressSaveService
 * @owasp A01 AC-SEC-CUS-02-X-02
 * @owasp A02 AC-SEC-CUS-02-X-05
 * Control (A01): A progress save with another customer's identifier changes nothing of that customer [Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)]
 * Control (A02): Progress is encrypted at rest when saved [Reuse EncryptionBaseline.encryptAtRest (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform saves progress after every step. The tenant is the one of the verified session (TenantContext.requireTenant) and
 * the customer is the one the guard gives; any other customer or tenant identifier in the call is ignored. The lesson is looked up inside the tenant (an unknown lesson
 * or one of another tenant gives the standard 404). In one TransactionHelper.run the row is locked, LaterWinsPolicy picks the state, the tip rules check the tip, the step
 * is written and the stage state is refreshed, so nothing is half saved. The row is held against the customer id inside the tenant, in the progress table, which lives in
 * storage the platform encrypts at rest (EncryptionBaseline, storage level).
 * @dependencies LessonReaderPort.find (ST-CUS02-005-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ProgressRepository.findForUpdate (ST-CUS02-004-BE-05); LaterWinsPolicy.resolve (ST-CUS02-005-BE-05); LessonProgressService.applyStep (other epic or framework; the stand-in LessonStepRules); ProgressRepository.upsertStep (ST-CUS02-004-BE-05); StageStatePort.refresh (ST-CUS02-004-BE-06); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); EncryptionBaseline.encryptAtRest (LLD-EPIC-PLT-01, ST-PLT01-014-IN-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressSaveService {
  constructor(private readonly deps: ProgressSaveDeps) {}

  /**
   * @story US-CUS02-005  @contract API-PRG-04  @subtask ST-CUS02-005-BE-04
   * In plain words: saves one finished step of the signed-in customer and gives the saved state with the stage state.
   * @dependencies LessonReaderPort.find (ST-CUS02-005-BE-06); TransactionHelper.run (ST-PLT01-006-BE-01); ProgressRepository (ST-CUS02-004-BE-05); LaterWinsPolicy.resolve (ST-CUS02-005-BE-05); StageStatePort.refresh (ST-CUS02-004-BE-06)
   */
  async save(input: ProgressSaveInput): Promise<ProgressSaved> {
    const { customerId, lessonId, state, tipIndex } = input ?? ({} as ProgressSaveInput);
    if (!text(customerId)) throw new Error('ProgressSaveService.save: a customer of the verified session is needed');
    this.check(lessonId, state, tipIndex);
    const tenantId = this.deps.tenant.requireTenant();
    if (!text(tenantId)) throw new Error('ProgressSaveService.save: a tenant of the verified session is needed');
    const lesson = await this.deps.lessons.find({ tenantId, lessonId });
    if (lesson === undefined) throw new BaseException('LESSON_NOT_FOUND', 'The lesson was not found.', 404);
    if (!isLessonView(lesson) || lesson.lessonId !== lessonId) throw new Error('ProgressSaveService.save: the lesson is not as the contract says');
    return this.deps.transaction.run(() => this.write(tenantId, customerId, lesson, state, tipIndex));
  }

  private check(lessonId: unknown, state: unknown, tipIndex: unknown): void {
    if (!text(lessonId)) throw issue('lessonId', 'The lesson is needed.');
    if (!STATES.includes(state as string)) throw issue('state', 'The state must be seen, skipped or done.');
    if (tipIndex !== undefined && (!Number.isInteger(tipIndex) || (tipIndex as number) < 0)) throw issue('tipIndex', 'The tip number must be a whole number, 0 or more.');
  }

  private async write(tenantId: string, customerId: string, lesson: LessonView, state: ProgressSaveInput['state'], tipIndex: number | undefined): Promise<ProgressSaved> {
    const stored = await this.deps.progress.findForUpdate(tenantId, customerId, lesson.lessonId);
    const tip = tipIndex ?? stored?.tip_index ?? 0;
    await (this.deps.steps ?? DEFAULT_STEP_RULES).applyStep({ state, tipIndex: tip }, lesson, { tenantId, customerId });
    const kept = this.deps.rules.resolve(stored, { state, tipIndex: tip, savedAt: new Date(this.deps.now()).toISOString() });
    const row = { id: stored?.id ?? this.deps.newId(), tenant_id: tenantId, customer_id: customerId, lesson_id: lesson.lessonId, state: kept.state, tip_index: kept.tipIndex, saved_at: kept.savedAt };
    const saved = await this.deps.progress.upsertStep(tenantId, row);
    const stage = await this.deps.stages.refresh({ tenantId, customerId, lessonId: lesson.lessonId });
    if (!isStageRefresh(stage)) throw new Error('ProgressSaveService.save: the stage state is not as the contract says');
    return { lessonId: saved.lesson_id, state: saved.state, tipIndex: saved.tip_index, savedAt: saved.saved_at, stageState: stage.state };
  }
}
