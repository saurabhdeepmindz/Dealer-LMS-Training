/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/not-earned-builder.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-002-BE-04
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind service
 */
import type { AttemptSummaryPort, StageCompletionReaderPort } from '../ports/issue-sources.port.js';

export type StepState = 'done' | 'open';
export interface NotEarnedStep {
  readonly name: 'Awareness' | 'Education' | 'Assessment';
  readonly state: StepState;
}

/** The not-yet-earned answer: the three steps and what is still open. */
export interface NotEarnedView {
  readonly state: 'not_earned';
  readonly steps: readonly NotEarnedStep[];
  readonly missing: readonly string[];
}

const STEPS: readonly NotEarnedStep['name'][] = ['Awareness', 'Education', 'Assessment'];
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS07-002-BE-04 | US-CUS07-002 | none | criteria AC-SEC-CUS-19-02
 * @class NotEarnedBuilder
 * @owasp A04 AC-SEC-CUS-19-02
 * Control (A04): A customer sees the not-yet-earned state - when they change the progress or result values in the request : the server ignores them and uses the stored progress and result. [New]
 * In plain words: Does one job of the story: platform gives the customer's certificate or the not-yet-earned state. It reads only the stored stage completion
 * (StageCompletionReaderPort.openStages) and the stored quiz status (AttemptSummaryPort.summarise) of the tenant and customer it is given; any other value in the call is
 * ignored. It returns the three steps (Awareness, Education, Assessment), each done or open, and the names still open. The assessment is done only when the stored
 * quiz result is PASSED.
 * @dependencies StageCompletionReaderPort.openStages (other epic or framework; the stand-in); AttemptSummaryService.summarise (other epic or framework; the stand-in AttemptSummaryPort)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NotEarnedBuilder {
  constructor(
    private readonly stages: StageCompletionReaderPort,
    private readonly summary: AttemptSummaryPort,
  ) {}

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-04
   * In plain words: the three steps with their stored state and what is still open; nothing the caller sends about progress or result is read.
   * @dependencies StageCompletionReaderPort.openStages (other epic or framework); AttemptSummaryService.summarise (other epic or framework)
   */
  async build(input: { readonly tenantId: string; readonly customerId: string }): Promise<NotEarnedView> {
    const { tenantId, customerId } = input ?? ({} as { tenantId: string; customerId: string });
    if (!text(tenantId) || !text(customerId)) throw new Error('NotEarnedBuilder.build: a tenant and a customer of the verified session are needed');
    const open = (await this.stages.openStages(tenantId, customerId)).map((s) => String(s).toLowerCase());
    const quiz = await this.summary.summarise(tenantId, customerId);
    const passed = quiz !== null && quiz.result === 'PASSED';
    const steps = STEPS.map((name): NotEarnedStep => {
      const done = name === 'Assessment' ? passed && !open.includes('assessment') : !open.includes(name.toLowerCase());
      return { name, state: done ? 'done' : 'open' };
    });
    return { state: 'not_earned', steps, missing: steps.filter((s) => s.state === 'open').map((s) => s.name) };
  }
}
