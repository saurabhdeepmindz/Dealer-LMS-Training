/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/stage-summary-builder.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-006-BE-05
 * @story US-CUS03-006
 * @contract none
 * @slice 6  @action new  @kind service
 */
import type { LogMasker } from '@libs/common';
import { isAssessmentResult } from '../ports/assessment-result.port.js';
import type { AssessmentResultPort } from '../ports/assessment-result.port.js';
import type { StageStateName } from '../ports/stage-state.port.js';

/**
 * Class RTM: ST-CUS03-006-BE-05 | US-CUS03-006 | none | criteria none of its own (platform controls apply)
 * @class StageSummaryBuilder
 * @owasp A02 AC-SEC-CUS-08-05
 * Control (A02): The customer's name is returned only where the screen needs it and masked in logs [Reuse LogMasker (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: it builds the summary of a finished stage: the tips seen out of the tips in it, the three stage states and the next step (the next stage, the quiz, or the quiz result). For the Assessment stage (the last stage) it asks AssessmentResultPort for the result of the customer and gives it instead of the summary: the stage counts as done only when the quiz is passed, a quiz that is not passed leaves the stage open with a retake. The customer's first name is in the answer only when it is asked for, and the log line holds no name and no customer id.
 * @dependencies AssessmentResultPort.resultFor (ST-CUS03-006-BE-06); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export type SummaryNextKind = 'stage' | 'assessment' | 'result' | 'certificate';

export interface SummaryStage {
  readonly stageId: string;
  readonly name: string;
  readonly state: StageStateName;
}

export interface SummaryNext {
  readonly kind: SummaryNextKind;
  readonly stageId: string;
  /** The words of the primary button. */
  readonly label: string;
}

export interface StageSummary {
  readonly stageId: string;
  readonly order: number;
  readonly tipsSeen: number;
  readonly tipsTotal: number;
  readonly stages: readonly SummaryStage[];
  readonly next: SummaryNext;
  /** The quiz result: only for the Assessment stage. */
  readonly result?: { readonly score: number; readonly passMark: number; readonly passed: boolean; readonly total?: number };
  /** Only for the Assessment stage: true when a retake is open (the quiz is not passed). */
  readonly retake?: boolean;
  /** The first name for the assistant message: only when it was asked for. */
  readonly assistant?: { readonly firstName: string };
}

export interface StageSummaryInput {
  readonly tenantId: string;
  readonly customerId: string;
  /** The stage that is finished. */
  readonly stageId: string;
  readonly tipsSeen: number;
  readonly tipsTotal: number;
  /** The visible stages in the tenant's order with their states. */
  readonly stages: readonly SummaryStage[];
  readonly firstName?: string;
}

export interface StageSummaryDeps {
  readonly results: AssessmentResultPort;
  readonly masker: Pick<LogMasker, 'mask'>;
}

const NAME = /^[\p{L}][\p{L} .'-]{0,39}$/u;
const whole = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;
const need = (v: unknown, what: string): void => {
  if (typeof v !== 'string' || v.trim() === '') throw new Error(`StageSummaryBuilder: the ${what} is missing`);
};

export class StageSummaryBuilder {
  constructor(private readonly deps: StageSummaryDeps) {}

  /** The summary of the finished stage with the three stage states and the next step; the Assessment stage gets the quiz result instead. */
  async build(input: StageSummaryInput): Promise<StageSummary> {
    need(input?.tenantId, 'tenant');
    need(input.customerId, 'customer');
    const index = Array.isArray(input.stages) ? input.stages.findIndex((s) => s.stageId === input.stageId) : -1;
    if (index < 0) throw new Error('StageSummaryBuilder: the stage is not one of the stages');
    if (!whole(input.tipsSeen) || !whole(input.tipsTotal) || input.tipsSeen > input.tipsTotal) throw new Error('StageSummaryBuilder: the tips counts do not add up');
    if (input.firstName !== undefined && (typeof input.firstName !== 'string' || !NAME.test(input.firstName))) throw new Error('StageSummaryBuilder: the name is not plain text of a few characters');
    const head = { stageId: input.stageId, order: index + 1, tipsSeen: input.tipsSeen, tipsTotal: input.tipsTotal };
    const assistant = input.firstName === undefined ? {} : { assistant: { firstName: input.firstName } };
    const last = input.stages.length - 1;
    if (index < last) {
      const next = input.stages[index + 1] as SummaryStage;
      const label = index + 1 === last ? 'Start the quiz' : `Start: ${next.name}`;
      return { ...head, stages: input.stages.map((s) => ({ stageId: s.stageId, name: s.name, state: s.state })), next: { kind: index + 1 === last ? 'assessment' : 'stage', stageId: next.stageId, label }, ...assistant };
    }
    return { ...head, ...(await this.assessment(input, last)), ...assistant };
  }

  /** The log line of a summary: the event, the stage, the counts and the kind of the next step; no name and no customer id, made through the log masker. */
  toLog(summary: StageSummary): { event: string; stageId: string; tipsSeen: number; tipsTotal: number; nextKind: SummaryNextKind } {
    return this.deps.masker.mask({ event: 'stage_summary_built', stageId: summary.stageId, tipsSeen: summary.tipsSeen, tipsTotal: summary.tipsTotal, nextKind: summary.next.kind }) as ReturnType<StageSummaryBuilder['toLog']>;
  }

  private async assessment(input: StageSummaryInput, last: number): Promise<Pick<StageSummary, 'stages' | 'next' | 'result' | 'retake'>> {
    const found = await this.deps.results.resultFor({ tenantId: input.tenantId, customerId: input.customerId });
    if (found !== undefined && !isAssessmentResult(found)) throw new Error('StageSummaryBuilder: the quiz result is not as the contract says');
    const passed = found?.passed === true;
    const stages = input.stages.map((s, i) => ({ stageId: s.stageId, name: s.name, state: i === last && !passed ? ('open' as const) : s.state }));
    const stageId = (input.stages[last] as SummaryStage).stageId;
    if (found === undefined) return { stages, next: { kind: 'assessment', stageId, label: 'Start the quiz' }, retake: false };
    return { stages, next: { kind: 'result', stageId, label: 'See your quiz result' }, result: { score: found.score, passMark: found.passMark, passed: found.passed, ...(found.total === undefined ? {} : { total: found.total }) }, retake: !passed };
  }
}
