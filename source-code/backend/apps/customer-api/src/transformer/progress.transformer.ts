/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/progress.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-02
 * @story US-CUS02-004
 * @contract API-PRG-02
 * @slice 4  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import { isRewardList, isScoreList, isStageStates } from '@libs/learning';
import type { RewardView, ScoreView, StageStates } from '@libs/learning';

/** What the transformer reads: the progress read of the learning library (a stage has its name and counts; the answer keeps the state and the percent only). */
export interface ProgressView extends StageStates {
  readonly scores: readonly ScoreView[];
  readonly rewards: readonly RewardView[];
  readonly certificateEarned: boolean;
}

export interface ProgressResponse {
  readonly data: {
    readonly percent: number;
    readonly stagesStarted: number;
    readonly stagesTotal: number;
    readonly lessonsDone: number;
    readonly lessonsTotal: number;
    readonly stages: ReadonlyArray<{ readonly stageId: string; readonly state: 'done' | 'open' | 'locked'; readonly percent: number }>;
    readonly next: { readonly stageId: string; readonly lessonId: string; readonly tipIndex: number } | null;
    readonly scores: ReadonlyArray<{ readonly stageId: string; readonly score: number; readonly outOf: number }>;
    readonly rewards: ReadonlyArray<{ readonly rewardId: string; readonly name: string; readonly earnedAt: string }>;
    readonly certificateEarned: boolean;
  };
}

const FIELDS = ['percent', 'stagesStarted', 'stagesTotal', 'lessonsDone', 'lessonsTotal', 'stages', 'next', 'scores', 'rewards', 'certificateEarned'] as const;

/**
 * Class RTM: ST-CUS02-004-BE-02 | US-CUS02-004 | API-PRG-02 | criteria AC-SEC-CUS-02-X-05
 * @class ProgressTransformer
 * @owasp A02 AC-SEC-CUS-02-X-05
 * Control (A02): A progress read response is marked not to be stored by browsers [Reuse NoStoreInterceptor.intercept (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-PRG-02 and sends back only the fields of the contract, so that no secret or personal data leaves the server. Each stage,
 * score, reward and the next step is rebuilt field by field, so a field the contract does not name never comes out; the top-level fields pass through
 * ResponseMapper.map. A result that is not shaped as the contract says is refused. The route carries NoStoreInterceptor.
 * @dependencies ResponseMapper (ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /**
   * @story US-CUS02-004  @contract API-PRG-02  @subtask ST-CUS02-004-BE-02
   * In plain words: return only what the contract answers: 200 {data:{percent, stagesStarted, stagesTotal, lessonsDone, lessonsTotal, stages:[{stageId, state, percent}], next, scores, rewards, certificateEarned}}.
   * @dependencies ResponseMapper (ST-PLT01-011-BE-04)
   */
  toResponse(read: ProgressView): ProgressResponse {
    const states = this.pick(read);
    if (!isStageStates(states) || !Array.isArray(read.scores) || !Array.isArray(read.rewards) || typeof read.certificateEarned !== 'boolean') {
      throw new Error('ProgressTransformer: the progress read is missing a field or holds an invalid one');
    }
    const scores = read.scores.map((s) => ({ stageId: s?.stageId, score: s?.score, outOf: s?.outOf }));
    const rewards = read.rewards.map((r) => ({ rewardId: r?.rewardId, name: r?.name, earnedAt: r?.earnedAt }));
    if (!isScoreList(scores) || !isRewardList(rewards)) throw new Error('ProgressTransformer: the progress read is missing a field or holds an invalid one');
    const clean = {
      percent: states.percent, stagesStarted: states.stagesStarted, stagesTotal: states.stagesTotal, lessonsDone: states.lessonsDone, lessonsTotal: states.lessonsTotal,
      stages: states.stages.map((s) => ({ stageId: s.stageId, state: s.state, percent: s.lessonsTotal === 0 ? 0 : Math.round((s.lessonsDone / s.lessonsTotal) * 100) })),
      next: states.next === null ? null : { stageId: states.next.stageId, lessonId: states.next.lessonId, tipIndex: states.next.tipIndex },
      scores, rewards, certificateEarned: read.certificateEarned,
    };
    return { data: this.mapper.map(clean as unknown as Record<string, unknown>, FIELDS) as unknown as ProgressResponse['data'] };
  }

  /** The stage part of the read with only the fields the stage door gives; anything else is dropped before the shape is checked. */
  private pick(read: ProgressView): unknown {
    if (typeof read !== 'object' || read === null || !Array.isArray(read.stages)) return undefined;
    const next = read.next === null || read.next === undefined ? null : { stageId: read.next.stageId, lessonId: read.next.lessonId, tipIndex: read.next.tipIndex };
    return {
      percent: read.percent, stagesStarted: read.stagesStarted, stagesTotal: read.stagesTotal, lessonsDone: read.lessonsDone, lessonsTotal: read.lessonsTotal,
      stages: read.stages.map((s) => ({ stageId: s?.stageId, name: s?.name, state: s?.state, lessonsDone: s?.lessonsDone, lessonsTotal: s?.lessonsTotal })), next,
    };
  }
}
