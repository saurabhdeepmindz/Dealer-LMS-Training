/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/results.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-08
 * @story US-CUS02-004
 * @contract API-PRG-02
 * @slice 4  @action new  @kind port
 */
export interface ResultsInput {
  /** The tenant of the verified session. */
  readonly tenantId: string;
  /** The customer of the verified session. */
  readonly customerId: string;
}

/** The score of one stage: `score` out of `outOf`. */
export interface ScoreView {
  readonly stageId: string;
  readonly score: number;
  readonly outOf: number;
}

/** One reward earned. */
export interface RewardView {
  readonly rewardId: string;
  readonly name: string;
  readonly earnedAt: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const whole = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;
const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));

/** True when the owner epic gave a well-formed list of scores. */
export const isScoreList = (v: unknown): v is readonly ScoreView[] =>
  Array.isArray(v) && v.every((s: ScoreView) => typeof s === 'object' && s !== null && only(s, ['stageId', 'score', 'outOf']) && text(s.stageId) && whole(s.score) && whole(s.outOf) && s.outOf > 0 && s.score <= s.outOf);

/** True when the owner epic gave a well-formed list of rewards. */
export const isRewardList = (v: unknown): v is readonly RewardView[] =>
  Array.isArray(v) && v.every((r: RewardView) => typeof r === 'object' && r !== null && only(r, ['rewardId', 'name', 'earnedAt']) && text(r.rewardId) && text(r.name) && typeof r.earnedAt === 'string' && !Number.isNaN(Date.parse(r.earnedAt)));

/**
 * Class RTM: ST-CUS02-004-BE-08 | US-CUS02-004 | API-PRG-02 | criteria none of its own (platform controls apply)
 * @class ResultsPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the
 * assessment epic (scores) and the reward epic (rewards). `InMemoryResults` is the stand-in until then; the guards above check what comes back.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ResultsPort {
  /** The scores of the customer, one per stage that has one, inside the tenant. */
  scoresFor(input: ResultsInput): Promise<readonly ScoreView[]>;
  /** The rewards the customer has earned, inside the tenant. */
  rewardsFor(input: ResultsInput): Promise<readonly RewardView[]>;
}
