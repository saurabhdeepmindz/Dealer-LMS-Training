/**
 * @file    contract.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the contract of the table of the lessons to look at again, run on the in-memory stand-in with two tenants: the rows of an attempt are written together, listed for that attempt and tenant only, one lesson once for each attempt.
 */
import { describe, expect, it } from 'vitest';
import { QuizAttemptLessonRepository } from './contract.js';
import { InMemoryQuizAttemptLessonRepository } from './in-memory.fakes.js';

const r = (tenant: string, attempt: string, lesson: string, n = 1) => ({ id: `${tenant}-${attempt}-${lesson}`, tenant_id: tenant, attempt_id: attempt, lesson_id: lesson, question_count: n }) as never;

describe('QuizAttemptLessonRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryQuizAttemptLessonRepository()).toBeInstanceOf(QuizAttemptLessonRepository);
  });

  it('insertMany keeps the rows and listForAttempt gives them for this tenant and attempt only', async () => {
    const repo = new InMemoryQuizAttemptLessonRepository();
    await repo.insertMany('t1', [r('t1', 'a1', 'l1', 2), r('t1', 'a1', 'l2', 1)]);
    await repo.insertMany('t2', [r('t2', 'a1', 'l9')]);
    await repo.insertMany('t1', [r('t1', 'a2', 'l3')]);
    expect((await repo.listForAttempt('t1', 'a1')).map((x) => [x.lesson_id, x.question_count])).toEqual([['l1', 2], ['l2', 1]]);
    expect((await repo.listForAttempt('t2', 'a1')).map((x) => x.lesson_id)).toEqual(['l9']);
    expect(await repo.listForAttempt('t1', 'a9')).toEqual([]);
  });

  it('refuses a row for another tenant, the same lesson twice in one attempt, a missing tenant; an empty list changes nothing', async () => {
    const repo = new InMemoryQuizAttemptLessonRepository();
    await expect(repo.insertMany('t2', [r('t1', 'a1', 'l1')])).rejects.toThrow(/another tenant/);
    await repo.insertMany('t1', [r('t1', 'a1', 'l1')]);
    await expect(repo.insertMany('t1', [r('t1', 'a1', 'l1')])).rejects.toThrow(/twice|already/);
    await expect(repo.insertMany('', [])).rejects.toThrow(/tenant is needed/);
    await expect(repo.insertMany('t1', [])).resolves.toEqual([]);
  });

  it('gives copies: changing what was read does not change the stored row', async () => {
    const repo = new InMemoryQuizAttemptLessonRepository();
    await repo.insertMany('t1', [r('t1', 'a1', 'l1', 2)]);
    ((await repo.listForAttempt('t1', 'a1'))[0] as { question_count: number }).question_count = 99;
    expect((await repo.listForAttempt('t1', 'a1'))[0]!.question_count).toBe(2);
  });
});
