/**
 * @file    contract.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the contract of the quiz answer table, run on the in-memory stand-in with two tenants: the drawn rows are kept empty, an answer is saved or skipped for one question of one attempt, the list of an attempt is in screen order, the seen questions are those of the customer's earlier attempts, and the other tenant's rows never appear.
 */
import { describe, expect, it } from 'vitest';
import { QuizAnswerRepository } from './contract.js';
import { InMemoryQuizAnswerRepository } from './in-memory.fakes.js';

const owners: Record<string, string> = { 't1:a1': 'u1', 't1:a2': 'u1', 't1:a3': 'u2', 't2:a1': 'u1' };
const drawn = (tenant: string, attempt: string, ids: string[]) => ids.map((q, i) => ({ id: `${attempt}-${q}`, tenant_id: tenant, attempt_id: attempt, question_id: q, question_version: 1, number: i + 1, option_chosen: null, skipped: false, answered_at: null })) as never[];
const make = () => new InMemoryQuizAnswerRepository((t, a) => owners[`${t}:${a}`]);

describe('QuizAnswerRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(make()).toBeInstanceOf(QuizAnswerRepository);
  });

  it('insertDrawn keeps the rows empty and listForAttempt gives them in screen order, for this tenant and attempt only', async () => {
    const repo = make();
    await repo.insertDrawn('t1', drawn('t1', 'a1', ['q3', 'q1', 'q2']));
    await repo.insertDrawn('t2', drawn('t2', 'a1', ['q9']));
    const list = await repo.listForAttempt('t1', 'a1');
    expect(list.map((r) => [r.number, r.question_id, r.option_chosen, r.skipped])).toEqual([[1, 'q3', null, false], [2, 'q1', null, false], [3, 'q2', null, false]]);
    expect((await repo.listForAttempt('t2', 'a1')).map((r) => r.question_id)).toEqual(['q9']);
    expect(await repo.listForAttempt('t1', 'a9')).toEqual([]);
  });

  it('refuses a drawn row for another tenant, a question twice in one attempt and a missing tenant', async () => {
    const repo = make();
    await expect(repo.insertDrawn('t2', drawn('t1', 'a1', ['q1']))).rejects.toThrow(/another tenant/);
    await repo.insertDrawn('t1', drawn('t1', 'a1', ['q1']));
    await expect(repo.insertDrawn('t1', drawn('t1', 'a1', ['q1']))).rejects.toThrow(/twice|already/);
    await expect(repo.insertDrawn('', [])).rejects.toThrow(/tenant is needed/);
  });

  it('upsert saves an option or a skip for one question and says how many rows changed; a question that is not in the attempt changes nothing', async () => {
    const repo = make();
    await repo.insertDrawn('t1', drawn('t1', 'a1', ['q1', 'q2']));
    expect(await repo.upsert('t1', 'a1', 'q1', 2, '2027-01-05T10:01:00.000Z')).toBe(1);
    expect(await repo.upsert('t1', 'a1', 'q2', null, '2027-01-05T10:02:00.000Z')).toBe(1);
    expect(await repo.upsert('t1', 'a1', 'q9', 1, '2027-01-05T10:03:00.000Z')).toBe(0);
    expect(await repo.upsert('t2', 'a1', 'q1', 1, '2027-01-05T10:03:00.000Z')).toBe(0);
    const list = await repo.listForAttempt('t1', 'a1');
    expect(list.map((r) => [r.option_chosen, r.skipped, r.answered_at])).toEqual([[2, false, '2027-01-05T10:01:00.000Z'], [null, true, '2027-01-05T10:02:00.000Z']]);
    await expect(repo.upsert('t1', 'a1', 'q1', 4 as never, '2027-01-05T10:03:00.000Z')).rejects.toThrow(/option/);
  });

  it('seenQuestionIds gives the questions of the customer in the tenant and not those of another customer or tenant', async () => {
    const repo = make();
    await repo.insertDrawn('t1', drawn('t1', 'a1', ['q1', 'q2']));
    await repo.insertDrawn('t1', drawn('t1', 'a2', ['q2', 'q3']));
    await repo.insertDrawn('t1', drawn('t1', 'a3', ['q7']));
    await repo.insertDrawn('t2', drawn('t2', 'a1', ['q8']));
    expect([...(await repo.seenQuestionIds('t1', 'u1'))].sort()).toEqual(['q1', 'q2', 'q3']);
    expect(await repo.seenQuestionIds('t1', 'u2')).toEqual(['q7']);
    expect(await repo.seenQuestionIds('t2', 'u1')).toEqual(['q8']);
    expect(await repo.seenQuestionIds('t1', 'u9')).toEqual([]);
  });

  it('clearForAttempt removes the rows of one attempt of one tenant and says how many', async () => {
    const repo = make();
    await repo.insertDrawn('t1', drawn('t1', 'a1', ['q1', 'q2']));
    await repo.insertDrawn('t2', drawn('t2', 'a1', ['q9']));
    expect(await repo.clearForAttempt('t2', 'a9')).toBe(0);
    expect(await repo.clearForAttempt('t1', 'a1')).toBe(2);
    expect(await repo.listForAttempt('t1', 'a1')).toEqual([]);
    expect((await repo.listForAttempt('t2', 'a1')).length).toBe(1);
  });
});
