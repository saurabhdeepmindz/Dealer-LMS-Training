/**
 * @file    database.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database class of the quiz answer table over a recording SQL runner: every query starts with the tenant condition and binds every value; the seen questions come from a join with the customer's own attempts; no query reads or writes a right option.
 */
import { describe, expect, it } from 'vitest';
import { QuizAnswerRepository } from './contract.js';
import { DatabaseQuizAnswerRepository } from './database.js';

const stored = { id: 'w1', tenant_id: 't1', attempt_id: 'a1', question_id: 'q1', question_version: 1, number: 1, option_chosen: null, skipped: false, answered_at: null };
const runnerOf = (rows: unknown[], rowCount: number | null = rows.length) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount } as never; } } };
};

describe('DatabaseQuizAnswerRepository', () => {
  it('is a QuizAnswerRepository', () => {
    expect(new DatabaseQuizAnswerRepository(runnerOf([]).runner)).toBeInstanceOf(QuizAnswerRepository);
  });

  it('insertDrawn is one insert for each row with nine bindings; a row for another tenant is refused before any query', async () => {
    const a = runnerOf([stored]);
    await new DatabaseQuizAnswerRepository(a.runner).insertDrawn('t1', [stored as never]);
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO quiz_answer \(id, tenant_id, attempt_id, question_id, question_version, number, option_chosen, skipped, answered_at\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8, \$9::timestamptz\) RETURNING /);
    expect(a.calls[0]!.bindings).toHaveLength(9);
    const b = runnerOf([stored]);
    await expect(new DatabaseQuizAnswerRepository(b.runner).insertDrawn('t2', [stored as never])).rejects.toThrow(/another tenant/);
    expect(b.calls).toHaveLength(0);
  });

  it('listForAttempt, upsert and clearForAttempt filter by tenant first and bind every value', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseQuizAnswerRepository(a.runner);
    expect((await repo.listForAttempt('t1', "a1'; drop table quiz_answer;--")).length).toBe(1);
    await repo.upsert('t1', 'a1', 'q1', 2, '2027-01-05T10:01:00.000Z');
    await repo.clearForAttempt('t1', 'a1');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND attempt_id = \$2 ORDER BY number$/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(a.calls[1]!.sql).toBe('UPDATE quiz_answer SET option_chosen = $4, skipped = $5, answered_at = $6::timestamptz WHERE tenant_id = $1 AND attempt_id = $2 AND question_id = $3');
    expect(a.calls[1]!.bindings).toEqual(['t1', 'a1', 'q1', 2, false, '2027-01-05T10:01:00.000Z']);
    expect(a.calls[2]!.sql).toBe('DELETE FROM quiz_answer WHERE tenant_id = $1 AND attempt_id = $2');
  });

  it('a skip binds a null option and skipped true', async () => {
    const a = runnerOf([], 1);
    await new DatabaseQuizAnswerRepository(a.runner).upsert('t1', 'a1', 'q1', null, '2027-01-05T10:01:00.000Z');
    expect(a.calls[0]!.bindings.slice(3, 5)).toEqual([null, true]);
  });

  it('seenQuestionIds joins the customer own attempts inside the tenant and gives the ids as text', async () => {
    const a = runnerOf([{ question_id: 'q1' }, { question_id: 'q2' }]);
    expect(await new DatabaseQuizAnswerRepository(a.runner).seenQuestionIds('t1', 'u1')).toEqual(['q1', 'q2']);
    expect(a.calls[0]!.sql).toBe('SELECT DISTINCT w.question_id FROM quiz_answer w JOIN quiz_attempt t ON t.tenant_id = w.tenant_id AND t.id = w.attempt_id WHERE t.tenant_id = $1 AND t.customer_id = $2');
    expect(a.calls[0]!.bindings).toEqual(['t1', 'u1']);
  });

  it('never reads a right option: no query names a key column', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseQuizAnswerRepository(a.runner);
    await repo.listForAttempt('t1', 'a1');
    await repo.seenQuestionIds('t1', 'u1');
    expect(a.calls.map((c) => c.sql).join(' ')).not.toMatch(/correct|answer_key|is_right/i);
  });
});
