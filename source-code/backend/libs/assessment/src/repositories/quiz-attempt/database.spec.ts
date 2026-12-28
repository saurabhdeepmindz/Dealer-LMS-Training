/**
 * @file    database.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-07
 * @tc      TC-CUS06-007-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database class of the quiz attempt table over a recording SQL runner: every query starts with the tenant condition, binds every value (a hostile text stays a binding), the lock of lockOwned is a row lock, the used count leaves out closed and in-progress attempts, and the results are written by one conditional update that holds the expected status, so two callers at the same moment cannot both win (AC-SEC-CUS-13-02, AC-SEC-CUS-06-X-05).
 */
import { describe, expect, it } from 'vitest';
import { DuplicateAttemptError, QuizAttemptRepository } from './contract.js';
import { DatabaseQuizAttemptRepository } from './database.js';

const stored = { id: 'a1', tenant_id: 't1', customer_id: 'u1', status: 'in_progress', question_count: 10, pass_mark_pct: 70, language: 'en', started_at: new Date('2027-01-05T10:00:00.000Z'), submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null };
const runnerOf = (rows: unknown[], rowCount: number | null = rows.length, fail?: unknown) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); if (fail) throw fail; return { rows, rowCount } as never; } } };
};

describe('DatabaseQuizAttemptRepository', () => {
  it('is a QuizAttemptRepository', () => {
    expect(new DatabaseQuizAttemptRepository(runnerOf([]).runner)).toBeInstanceOf(QuizAttemptRepository);
  });

  it('the reads filter by tenant first, bind every value and give the dates as text', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseQuizAttemptRepository(a.runner);
    expect((await repo.latestByCustomer('t1', "u1'; drop table quiz_attempt;--"))?.started_at).toBe('2027-01-05T10:00:00.000Z');
    await repo.latestPassed('t1', 'u1');
    await repo.findOwned('t1', 'u1', 'a1');
    const where = a.calls.map((c) => /WHERE (.*?)( ORDER| LIMIT|$)/.exec(c.sql)?.[1]);
    expect(where[0]).toBe("tenant_id = $1 AND customer_id = $2 AND status <> 'closed'");
    expect(where[1]).toBe("tenant_id = $1 AND customer_id = $2 AND status = 'passed'");
    expect(where[2]).toBe('tenant_id = $1 AND customer_id = $2 AND id = $3');
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(a.calls[0]!.bindings).toEqual(['t1', "u1'; drop table quiz_attempt;--"]);
  });

  it('a read that finds nothing gives nothing; a missing tenant is refused before any query', async () => {
    const a = runnerOf([]);
    const repo = new DatabaseQuizAttemptRepository(a.runner);
    expect(await repo.latestByCustomer('t1', 'u1')).toBeUndefined();
    await expect(repo.findOwned('', 'u1', 'a1')).rejects.toThrow(/tenant is needed/);
    expect(a.calls).toHaveLength(1);
  });

  it('AC-SEC-CUS-13-02 lockOwned is the same read with a row lock (FOR UPDATE) and the same tenant and customer conditions', async () => {
    const a = runnerOf([stored]);
    await new DatabaseQuizAttemptRepository(a.runner).lockOwned('t1', 'u1', 'a1');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 AND id = \$3 FOR UPDATE$/);
    expect(a.calls[0]!.bindings).toEqual(['t1', 'u1', 'a1']);
  });

  it('countUsed counts the submitted, passed and not passed attempts and gives a number', async () => {
    const a = runnerOf([{ total: '3' }]);
    expect(await new DatabaseQuizAttemptRepository(a.runner).countUsed('t1', 'u1')).toBe(3);
    expect(a.calls[0]!.sql).toBe("SELECT count(*) AS total FROM quiz_attempt WHERE tenant_id = $1 AND customer_id = $2 AND status IN ('submitted', 'passed', 'not_passed')");
    expect(a.calls[0]!.bindings).toEqual(['t1', 'u1']);
  });

  it('insert is one insert with thirteen bindings; a row for another tenant is refused; a unique violation is a second attempt in progress', async () => {
    const a = runnerOf([stored]);
    await new DatabaseQuizAttemptRepository(a.runner).insert('t1', { ...stored, started_at: '2027-01-05T10:00:00.000Z' } as never);
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO quiz_attempt \(id, tenant_id, customer_id, status, question_count, pass_mark_pct, language, started_at, submitted_at, correct_count, wrong_count, skipped_count, passed\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8::timestamptz, \$9::timestamptz, \$10, \$11, \$12, \$13\) RETURNING /);
    expect(a.calls[0]!.bindings).toHaveLength(13);
    await expect(new DatabaseQuizAttemptRepository(runnerOf([stored]).runner).insert('t2', { ...stored, started_at: '2027-01-05T10:00:00.000Z' } as never)).rejects.toThrow(/another tenant/);
    await expect(new DatabaseQuizAttemptRepository(runnerOf([], 0, { code: '23505' }).runner).insert('t1', { ...stored, started_at: '2027-01-05T10:00:00.000Z' } as never)).rejects.toBeInstanceOf(DuplicateAttemptError);
    await expect(new DatabaseQuizAttemptRepository(runnerOf([], 0, new Error('db down')).runner).insert('t1', { ...stored, started_at: '2027-01-05T10:00:00.000Z' } as never)).rejects.toThrow('db down');
  });

  it('close, moveToSubmitted and markSubmitted are conditional updates: the where clause holds the tenant, the customer where it is known, and the expected status', async () => {
    const a = runnerOf([], 1);
    const repo = new DatabaseQuizAttemptRepository(a.runner);
    expect(await repo.close('t1', 'u1', 'a1')).toBe(1);
    expect(await repo.moveToSubmitted('t1', 'u1', 'a1', '2027-01-05T10:20:00.000Z')).toBe(1);
    expect(await repo.markSubmitted('t1', 'a1', { correct: 8, wrong: 1, skipped: 1, passed: true })).toBe(1);
    expect(a.calls[0]!.sql).toBe("UPDATE quiz_attempt SET status = 'closed' WHERE tenant_id = $1 AND customer_id = $2 AND id = $3 AND status = 'in_progress'");
    expect(a.calls[1]!.sql).toBe("UPDATE quiz_attempt SET status = 'submitted', submitted_at = $4::timestamptz WHERE tenant_id = $1 AND customer_id = $2 AND id = $3 AND status = 'in_progress'");
    expect(a.calls[2]!.sql).toBe("UPDATE quiz_attempt SET correct_count = $3, wrong_count = $4, skipped_count = $5, passed = $6, status = CASE WHEN $6 THEN 'passed' ELSE 'not_passed' END WHERE tenant_id = $1 AND id = $2 AND status = 'submitted'");
    expect(a.calls[2]!.bindings).toEqual(['t1', 'a1', 8, 1, 1, true]);
  });

  it('says 0 when no row changed (null row count counts as 0), and never builds a query from a value', async () => {
    const a = runnerOf([], null);
    expect(await new DatabaseQuizAttemptRepository(a.runner).close('t1', "u1' OR '1'='1", 'a1')).toBe(0);
    expect(a.calls[0]!.sql).not.toContain("OR '1'");
    expect(a.calls[0]!.bindings).toContain("u1' OR '1'='1");
  });
});
