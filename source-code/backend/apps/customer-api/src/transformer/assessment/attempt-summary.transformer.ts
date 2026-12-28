/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-001-BE-02
 * @story US-CUS06-001
 * @contract none
 * @slice 1  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import type { AttemptSummary } from '@libs/assessment';

export interface AttemptSummaryResponse {
  readonly data: AttemptSummary;
}

const FIELDS = ['status', 'questionCount', 'passMarkPct', 'optionsPerQuestion', 'answered', 'skipped', 'attemptId', 'triesLimit', 'triesLeft', 'unlimited', 'waitLeftSeconds', 'canStart'] as const;
const STATUSES = ['NOT_STARTED', 'IN_PROGRESS', 'PASSED'];
const whole = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;
const orNull = (v: unknown): boolean => v === null || whole(v);

/**
 * Class RTM: ST-CUS06-001-BE-02 | US-CUS06-001 | none | criteria AC-SEC-CUS-12-03
 * @class AttemptSummaryTransformer
 * In plain words: Builds the answer of the quiz introduction and sends back only the named fields (status, counts, pass mark, tries, attempt id), so no question, picture address, answer key or other field can leave by accident.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptSummaryTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  toView(summary: AttemptSummary): AttemptSummaryResponse {
    const s = summary as unknown as Record<string, unknown> | null;
    const ok =
      typeof s === 'object' && s !== null && STATUSES.includes(s.status as string) && whole(s.questionCount) && whole(s.passMarkPct) && s.optionsPerQuestion === 3 && whole(s.answered) && whole(s.skipped) &&
      (s.attemptId === null || (typeof s.attemptId === 'string' && s.attemptId !== '')) && orNull(s.triesLimit) && orNull(s.triesLeft) && typeof s.unlimited === 'boolean' && whole(s.waitLeftSeconds) && typeof s.canStart === 'boolean';
    if (!ok) throw new Error('AttemptSummaryTransformer: the summary is missing a field or holds an invalid one');
    return { data: this.mapper.map(s as Record<string, unknown>, FIELDS) as unknown as AttemptSummary };
  }
}
