/**
 * @file    assessment-result.fakes.spec.ts
 * @module  Learning
 * @story   US-CUS03-006
 * @subtask ST-CUS03-006-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: InMemoryAssessmentResult stands in for the quiz result of the assessment epic: it answers as AssessmentResultPort says from what a test seeds, keeps tenants and customers apart, can be told to fail or give a chosen answer once, and refuses to be seeded with a result the contract would not accept.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryAssessmentResult } from './assessment-result.fakes.js';
import { isAssessmentResult } from './assessment-result.port.js';

const passed = { score: 9, passMark: 7, passed: true, attempts: 2 };

describe('InMemoryAssessmentResult', () => {
  it('gives the result seeded for the customer of the tenant, in the shape of the contract', async () => {
    const s = new InMemoryAssessmentResult();
    s.seed('t1', 'c1', passed);
    const r = await s.resultFor({ tenantId: 't1', customerId: 'c1' });
    expect(isAssessmentResult(r)).toBe(true);
    expect(r).toEqual(passed);
  });

  it('gives nothing for a customer who has not taken the quiz, for another customer and for another tenant', async () => {
    const s = new InMemoryAssessmentResult();
    s.seed('t1', 'c1', passed);
    expect(await s.resultFor({ tenantId: 't1', customerId: 'c2' })).toBeUndefined();
    expect(await s.resultFor({ tenantId: 't2', customerId: 'c1' })).toBeUndefined();
  });

  it('gives a copy and replaces the result when it is seeded again', async () => {
    const s = new InMemoryAssessmentResult();
    s.seed('t1', 'c1', passed);
    const first = await s.resultFor({ tenantId: 't1', customerId: 'c1' });
    (first as { score: number }).score = 0;
    expect((await s.resultFor({ tenantId: 't1', customerId: 'c1' }))?.score).toBe(9);
    s.seed('t1', 'c1', { score: 3, passMark: 7, passed: false, attempts: 3 });
    expect((await s.resultFor({ tenantId: 't1', customerId: 'c1' }))?.passed).toBe(false);
  });

  it('refuses to be seeded with a result that is not as the contract says and without a tenant or customer', () => {
    const s = new InMemoryAssessmentResult();
    expect(() => s.seed('t1', 'c1', { ...passed, passed: false })).toThrow(/not as the contract says/);
    expect(() => s.seed(' ', 'c1', passed)).toThrow(/tenant/);
    expect(() => s.seed('t1', '', passed)).toThrow(/customer/);
  });

  it('fails once when told to and gives one chosen answer once', async () => {
    const s = new InMemoryAssessmentResult();
    s.seed('t1', 'c1', passed);
    s.failNext(new Error('result store down'));
    await expect(s.resultFor({ tenantId: 't1', customerId: 'c1' })).rejects.toThrow('result store down');
    s.answerNext({ found: { score: 'x' } as never });
    expect(await s.resultFor({ tenantId: 't1', customerId: 'c1' })).toEqual({ score: 'x' });
    expect(await s.resultFor({ tenantId: 't1', customerId: 'c1' })).toEqual(passed);
  });
});
