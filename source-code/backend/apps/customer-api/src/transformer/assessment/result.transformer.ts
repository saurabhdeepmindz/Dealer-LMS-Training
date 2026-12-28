/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/result.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-006-BE-02
 * @story US-CUS06-006
 * @contract none
 * @slice 6  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import { PassMarkPolicy } from '@libs/assessment';
import type { AttemptResult } from '@libs/assessment';

export interface ResultResponse {
  readonly data: {
    readonly attemptId: string;
    readonly correct: number;
    readonly wrong: number;
    readonly skipped: number;
    readonly questionCount: number;
    readonly percent: number;
    readonly passMark: number;
    readonly passed: boolean;
    readonly lessons: ReadonlyArray<{ readonly lessonId: string; readonly title: string | null; readonly questionCount: number }>;
    readonly certificate: { readonly certificateId: string; readonly serial: string } | null;
  };
}

const FIELDS = ['attemptId', 'correct', 'wrong', 'skipped', 'questionCount', 'percent', 'passMark', 'passed', 'lessons', 'certificate'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const whole = (v: unknown, min = 0): v is number => typeof v === 'number' && Number.isInteger(v) && v >= min;
const bad = (): Error => new Error('ResultTransformer: the result is missing a field or holds an invalid one');

/**
 * Class RTM: ST-CUS06-006-BE-02 | US-CUS06-006 | none | criteria AC-SEC-CUS-14-02
 * @class ResultTransformer
 * In plain words: Shapes the result so that only the named fields leave: counts, the percent worked out from the stored counts, the pass mark, the passed flag, the lessons to look at again (id, title, count) and the certificate id and serial when issued. No answer key and no right or wrong for a single question; the route sets the no-store header.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ResultTransformer {
  constructor(
    private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper(),
    private readonly passMark: Pick<PassMarkPolicy, 'percentOf'> = new PassMarkPolicy(),
  ) {}

  toView(result: AttemptResult): ResultResponse {
    const r = result as unknown as Record<string, unknown> | null;
    if (typeof r !== 'object' || r === null || !text(r.attemptId) || !whole(r.correct) || !whole(r.wrong) || !whole(r.skipped) || !whole(r.total, 1) || !whole(r.passMarkPct) || typeof r.passed !== 'boolean' || !Array.isArray(r.lessons)) throw bad();
    const lessons = r.lessons.map((l: Record<string, unknown>) => {
      if (!text(l?.lessonId) || !(l.title === null || text(l.title)) || !whole(l.questionCount)) throw bad();
      return { lessonId: l.lessonId, title: l.title, questionCount: l.questionCount };
    });
    const c = r.certificate as Record<string, unknown> | null | undefined;
    if (c !== null && c !== undefined && (!text(c.certificateId) || !text(c.serial))) throw bad();
    const clean = {
      attemptId: r.attemptId,
      correct: r.correct,
      wrong: r.wrong,
      skipped: r.skipped,
      questionCount: r.total,
      percent: this.passMark.percentOf(r.correct, r.total),
      passMark: r.passMarkPct,
      passed: r.passed,
      lessons,
      certificate: c ? { certificateId: c.certificateId, serial: c.serial } : null,
    };
    return { data: this.mapper.map(clean, FIELDS) as unknown as ResultResponse['data'] };
  }
}
