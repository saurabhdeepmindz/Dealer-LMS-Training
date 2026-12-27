/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/assessment-result.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-006-BE-07
 * @story US-CUS03-006
 * @contract none
 * @slice 6  @action new  @kind fake
 */
import { isAssessmentResult } from './assessment-result.port.js';
import type { AssessmentResult, AssessmentResultInput, AssessmentResultPort } from './assessment-result.port.js';

/**
 * Class RTM: ST-CUS03-006-BE-07 | US-CUS03-006 | none | criteria none of its own (platform controls apply)
 * @class InMemoryAssessmentResult
 * In plain words: A stand-in for AssessmentResultPort, used by tests until the owner epic gives the real class. It holds the result given to `seed` for each customer of each tenant and answers nothing for anyone else. `failNext` makes the next call fail once; `answerNext` gives one chosen answer, so a test can show that a caller refuses a bad answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryAssessmentResult implements AssessmentResultPort {
  private readonly held = new Map<string, AssessmentResult>();
  private failure: Error | undefined;
  private next: { readonly found: AssessmentResult | undefined } | undefined;

  /** Fills the stand-in with the result of one customer of one tenant (a result held for that customer is replaced); a result that is not as the contract says is refused. */
  seed(tenantId: string, customerId: string, result: AssessmentResult): void {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('InMemoryAssessmentResult.seed: the tenant is missing');
    if (typeof customerId !== 'string' || customerId.trim() === '') throw new Error('InMemoryAssessmentResult.seed: the customer is missing');
    if (!isAssessmentResult(result)) throw new Error('InMemoryAssessmentResult.seed: the result is not as the contract says');
    this.held.set(`${tenantId}|${customerId}`, { ...result });
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  /** The next call gives this answer once, whatever it is. */
  answerNext(answer: { readonly found: AssessmentResult | undefined }): void {
    this.next = answer;
  }

  async resultFor(input: AssessmentResultInput): Promise<AssessmentResult | undefined> {
    if (this.failure) {
      const error = this.failure;
      this.failure = undefined;
      throw error;
    }
    if (this.next) {
      const { found } = this.next;
      this.next = undefined;
      return found;
    }
    const found = this.held.get(`${input.tenantId}|${input.customerId}`);
    return found === undefined ? undefined : { ...found };
  }
}
