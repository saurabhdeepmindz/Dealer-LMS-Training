/**
 * @file    result.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS06-006
 * @subtask ST-CUS06-006-BE-02
 * @tc      TC-CUS06-006-S02, TC-CUS06-006-S05, TC-CUS06-006-S06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ResultTransformer shapes the result so only the named fields leave: counts, the percent worked out from the stored counts, the pass mark, the passed flag, the lessons to look at again (id, title, count) and the certificate id and serial when issued. No answer key and no right or wrong for a single question.
 */
import { describe, expect, it } from 'vitest';
import { ResultTransformer } from './result.transformer.js';

const result = { attemptId: 'a1', status: 'passed' as const, correct: 8, wrong: 1, skipped: 1, total: 10, passMarkPct: 70, passed: true, lessons: [{ lessonId: 'l-1', title: 'Brakes', questionCount: 2 }], certificate: { certificateId: 'cert-1', serial: 'CERT-1' } };

describe('ResultTransformer.toView', () => {
  it('gives counts, percent, pass mark, passed flag, lessons and certificate', () => {
    expect(new ResultTransformer().toView(result)).toEqual({
      data: { attemptId: 'a1', correct: 8, wrong: 1, skipped: 1, questionCount: 10, percent: 80, passMark: 70, passed: true, lessons: [{ lessonId: 'l-1', title: 'Brakes', questionCount: 2 }], certificate: { certificateId: 'cert-1', serial: 'CERT-1' } },
    });
  });

  it('gives a null certificate when none was issued, and a passed flag of false below the mark', () => {
    const out = new ResultTransformer().toView({ ...result, status: 'not_passed', correct: 4, wrong: 5, skipped: 1, passed: false, certificate: null });
    expect(out.data).toMatchObject({ percent: 40, passed: false, passMark: 70, certificate: null });
  });

  it('S02, S05 and S06: never lets a key, a question or any other field come out', () => {
    const dirty = { ...result, rightOption: 2, answerKey: [1], questions: [{ id: 'q-1' }], lessons: [{ lessonId: 'l-1', title: 'Brakes', questionCount: 2, rightAnswers: [1], questionId: 'q-9' }], tenant_id: 't9', customer_id: 'c9' } as never;
    const out = JSON.stringify(new ResultTransformer().toView(dirty));
    expect(out).not.toMatch(/rightOption|answerKey|questions|rightAnswers|q-9|t9|c9/);
  });

  it('refuses a result that is not shaped as expected', () => {
    const t = new ResultTransformer();
    for (const bad of [null, undefined, 'x', {}, { ...result, correct: -1 }, { ...result, total: 0 }, { ...result, passed: 'yes' }, { ...result, lessons: 'none' }, { ...result, lessons: [{ lessonId: '', title: 'x', questionCount: 1 }] }, { ...result, certificate: { certificateId: '' } }]) {
      expect(() => t.toView(bad as never), JSON.stringify(bad)).toThrow(/ResultTransformer/);
    }
  });
});
