/**
 * @file    database.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database class of the table of the lessons to look at again over a recording SQL runner: every query starts with the tenant condition and binds every value.
 */
import { describe, expect, it } from 'vitest';
import { QuizAttemptLessonRepository } from './contract.js';
import { DatabaseQuizAttemptLessonRepository } from './database.js';

const stored = { id: 'l1', tenant_id: 't1', attempt_id: 'a1', lesson_id: 'ls1', question_count: 2 };
const runnerOf = (rows: unknown[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount: rows.length } as never; } } };
};

describe('DatabaseQuizAttemptLessonRepository', () => {
  it('is a QuizAttemptLessonRepository', () => {
    expect(new DatabaseQuizAttemptLessonRepository(runnerOf([]).runner)).toBeInstanceOf(QuizAttemptLessonRepository);
  });

  it('insertMany is one insert for each row with five bindings; a row for another tenant is refused before any query; an empty list runs no query', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseQuizAttemptLessonRepository(a.runner);
    await repo.insertMany('t1', [stored as never]);
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO quiz_attempt_lesson \(id, tenant_id, attempt_id, lesson_id, question_count\) VALUES \(\$1, \$2, \$3, \$4, \$5\) RETURNING /);
    expect(a.calls[0]!.bindings).toEqual(['l1', 't1', 'a1', 'ls1', 2]);
    await expect(repo.insertMany('t2', [stored as never])).rejects.toThrow(/another tenant/);
    expect(await repo.insertMany('t1', [])).toEqual([]);
    expect(a.calls).toHaveLength(1);
  });

  it('listForAttempt filters by tenant first, binds every value and orders by lesson', async () => {
    const a = runnerOf([stored]);
    expect((await new DatabaseQuizAttemptLessonRepository(a.runner).listForAttempt('t1', "a1'; drop table quiz_attempt_lesson;--")).length).toBe(1);
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND attempt_id = \$2 ORDER BY lesson_id$/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
  });
});
