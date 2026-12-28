/**
 * @file    contract.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-07
 * @tc      TC-CUS06-007-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the contract of the quiz attempt table, run on the in-memory stand-in with two tenants: every read and write is limited to the tenant and the customer (S02, the other tenant's rows never appear); one attempt in progress for each customer; the result is written once, only to a submitted attempt, and never again (AC-SEC-CUS-06-X-05); the used count leaves out attempts that were closed or are still in progress.
 */
import { describe, expect, it } from 'vitest';
import { DuplicateAttemptError, QuizAttemptRepository } from './contract.js';
import { InMemoryQuizAttemptRepository } from './in-memory.fakes.js';

const row = (over: Record<string, unknown> = {}) =>
  ({ id: 'a1', tenant_id: 't1', customer_id: 'u1', status: 'in_progress', question_count: 10, pass_mark_pct: 70, language: 'en', started_at: '2027-01-05T10:00:00.000Z', submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null, ...over }) as never;
const result = { correct: 8, wrong: 1, skipped: 1, passed: true };

describe('QuizAttemptRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryQuizAttemptRepository()).toBeInstanceOf(QuizAttemptRepository);
  });

  it('insert keeps a row and gives a copy; findOwned reads it only for the right tenant and customer (S02)', async () => {
    const repo = new InMemoryQuizAttemptRepository();
    const made = await repo.insert('t1', row());
    (made as { language: string }).language = 'hi';
    expect((await repo.findOwned('t1', 'u1', 'a1'))?.language).toBe('en');
    expect(await repo.findOwned('t2', 'u1', 'a1')).toBeUndefined();
    expect(await repo.findOwned('t1', 'u2', 'a1')).toBeUndefined();
    expect(await repo.lockOwned('t1', 'u2', 'a1')).toBeUndefined();
    expect((await repo.lockOwned('t1', 'u1', 'a1'))?.id).toBe('a1');
  });

  it('refuses a row for another tenant, a missing tenant and a second attempt in progress for the same customer', async () => {
    const repo = new InMemoryQuizAttemptRepository();
    await expect(repo.insert('t2', row())).rejects.toThrow(/another tenant/);
    await expect(repo.insert('', row())).rejects.toThrow(/tenant is needed/);
    await repo.insert('t1', row());
    await expect(repo.insert('t1', row({ id: 'a2' }))).rejects.toBeInstanceOf(DuplicateAttemptError);
    await expect(repo.insert('t1', row({ id: 'a3', customer_id: 'u2' }))).resolves.toBeTruthy();
    await expect(repo.insert('t2', row({ id: 'a4', tenant_id: 't2' }))).resolves.toBeTruthy();
  });

  it('latestByCustomer gives the newest attempt that is not closed, for this tenant and customer only', async () => {
    const repo = new InMemoryQuizAttemptRepository();
    await repo.insert('t1', row({ id: 'a1', status: 'not_passed', started_at: '2027-01-01T10:00:00.000Z', submitted_at: '2027-01-01T10:10:00.000Z', correct_count: 3, wrong_count: 7, skipped_count: 0, passed: false }));
    await repo.insert('t1', row({ id: 'a2', status: 'closed', started_at: '2027-01-02T10:00:00.000Z' }));
    expect((await repo.latestByCustomer('t1', 'u1'))?.id).toBe('a1');
    await repo.insert('t1', row({ id: 'a3', started_at: '2027-01-03T10:00:00.000Z' }));
    expect((await repo.latestByCustomer('t1', 'u1'))?.id).toBe('a3');
    expect(await repo.latestByCustomer('t2', 'u1')).toBeUndefined();
    expect(await repo.latestByCustomer('t1', 'u2')).toBeUndefined();
  });

  it('latestPassed gives a passed attempt of this customer and tenant, or nothing', async () => {
    const repo = new InMemoryQuizAttemptRepository();
    await repo.insert('t1', row({ id: 'a1', status: 'passed', submitted_at: '2027-01-01T10:10:00.000Z', correct_count: 8, wrong_count: 2, skipped_count: 0, passed: true }));
    expect((await repo.latestPassed('t1', 'u1'))?.id).toBe('a1');
    expect(await repo.latestPassed('t2', 'u1')).toBeUndefined();
    expect(await repo.latestPassed('t1', 'u2')).toBeUndefined();
  });

  it('countUsed counts the submitted, passed and not passed attempts only', async () => {
    const repo = new InMemoryQuizAttemptRepository();
    const done = { submitted_at: '2027-01-01T10:10:00.000Z', correct_count: 3, wrong_count: 7, skipped_count: 0 };
    await repo.insert('t1', row({ id: 'a1', status: 'not_passed', passed: false, ...done }));
    await repo.insert('t1', row({ id: 'a2', status: 'closed' }));
    await repo.insert('t1', row({ id: 'a3', status: 'passed', passed: true, ...done }));
    await repo.insert('t1', row({ id: 'a4' }));
    await repo.insert('t2', row({ id: 'a5', tenant_id: 't2', status: 'passed', passed: true, ...done }));
    expect(await repo.countUsed('t1', 'u1')).toBe(2);
    expect(await repo.countUsed('t2', 'u1')).toBe(1);
    expect(await repo.countUsed('t1', 'u9')).toBe(0);
  });

  it('close changes only an attempt in progress of the right customer and says how many rows changed', async () => {
    const repo = new InMemoryQuizAttemptRepository();
    await repo.insert('t1', row());
    expect(await repo.close('t1', 'u2', 'a1')).toBe(0);
    expect(await repo.close('t2', 'u1', 'a1')).toBe(0);
    expect(await repo.close('t1', 'u1', 'a1')).toBe(1);
    expect(await repo.close('t1', 'u1', 'a1')).toBe(0);
    expect((await repo.findOwned('t1', 'u1', 'a1'))?.status).toBe('closed');
  });

  it('AC-SEC-CUS-06-X-05 the result is written once: moveToSubmitted then markSubmitted; a second write changes nothing', async () => {
    const repo = new InMemoryQuizAttemptRepository();
    await repo.insert('t1', row());
    expect(await repo.markSubmitted('t1', 'a1', result)).toBe(0);
    expect(await repo.moveToSubmitted('t1', 'u2', 'a1', '2027-01-05T10:20:00.000Z')).toBe(0);
    expect(await repo.moveToSubmitted('t1', 'u1', 'a1', '2027-01-05T10:20:00.000Z')).toBe(1);
    expect(await repo.moveToSubmitted('t1', 'u1', 'a1', '2027-01-05T10:21:00.000Z')).toBe(0);
    expect(await repo.markSubmitted('t2', 'a1', result)).toBe(0);
    expect(await repo.markSubmitted('t1', 'a1', result)).toBe(1);
    expect(await repo.markSubmitted('t1', 'a1', { correct: 1, wrong: 9, skipped: 0, passed: false })).toBe(0);
    const a = await repo.findOwned('t1', 'u1', 'a1');
    expect([a?.status, a?.correct_count, a?.wrong_count, a?.skipped_count, a?.passed, a?.submitted_at]).toEqual(['passed', 8, 1, 1, true, '2027-01-05T10:20:00.000Z']);
  });

  it('a result that is not passed gives the status not_passed', async () => {
    const repo = new InMemoryQuizAttemptRepository();
    await repo.insert('t1', row());
    await repo.moveToSubmitted('t1', 'u1', 'a1', '2027-01-05T10:20:00.000Z');
    await repo.markSubmitted('t1', 'a1', { correct: 3, wrong: 7, skipped: 0, passed: false });
    expect((await repo.findOwned('t1', 'u1', 'a1'))?.status).toBe('not_passed');
  });

  it('refuses a result whose counts are not whole numbers', async () => {
    const repo = new InMemoryQuizAttemptRepository();
    await repo.insert('t1', row());
    await repo.moveToSubmitted('t1', 'u1', 'a1', '2027-01-05T10:20:00.000Z');
    await expect(repo.markSubmitted('t1', 'a1', { correct: -1, wrong: 1, skipped: 0, passed: false })).rejects.toThrow(/counts/);
    await expect(repo.markSubmitted('t1', 'a1', { correct: 1.5, wrong: 1, skipped: 0, passed: false })).rejects.toThrow(/counts/);
  });
});
