/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/assessment-result.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-006-BE-06
 * @story US-CUS03-006
 * @contract none
 * @slice 6  @action new  @kind port
 */
/**
 * Class RTM: ST-CUS03-006-BE-06 | US-CUS03-006 | none | criteria none of its own (platform controls apply)
 * @class AssessmentResultPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over the result operations of EPIC-CUS-06 (TBD-CUS03-06); tests use InMemoryAssessmentResult. It gives the quiz result of one customer (the score, the pass mark, whether it is passed and the number of tries), or nothing when the customer has not taken the quiz; `isAssessmentResult` checks what comes back.
 * @dependencies InMemoryAssessmentResult (ST-CUS03-006-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface AssessmentResultInput {
  /** The tenant of the verified session. */
  readonly tenantId: string;
  /** The customer of the verified session: the result of another customer is never asked for. */
  readonly customerId: string;
}

export interface AssessmentResult {
  readonly score: number;
  readonly passMark: number;
  readonly passed: boolean;
  readonly attempts: number;
  /** Out of how many questions the score is; left out when the source does not know. */
  readonly total?: number;
}

const whole = (v: unknown, min: number): v is number => typeof v === 'number' && Number.isInteger(v) && v >= min;

/** True when the value is a score, a pass mark, the passed flag that follows from them and the number of tries, and nothing more. */
export const isAssessmentResult = (v: unknown): v is AssessmentResult => {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
  const r = v as AssessmentResult;
  if (!Object.keys(r).every((k) => k === 'score' || k === 'passMark' || k === 'passed' || k === 'attempts' || k === 'total')) return false;
  if (r.total !== undefined && !(whole(r.total, 1) && r.total >= r.score && r.total >= r.passMark)) return false;
  return whole(r.score, 0) && whole(r.passMark, 1) && whole(r.attempts, 1) && typeof r.passed === 'boolean' && r.passed === r.score >= r.passMark;
};

export interface AssessmentResultPort {
  /** The latest quiz result of the customer, or undefined when the customer has not taken the quiz. */
  resultFor(input: AssessmentResultInput): Promise<AssessmentResult | undefined>;
}
