/**
 * @file    database.spec.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, filters by tenant first and makes every change one conditional update.
 */
import { describe, expect, it } from 'vitest';
import { OneTimeCodeRepository } from './contract.js';
import { DatabaseOneTimeCodeRepository } from './database.js';

const runnerOf = (rows: unknown[], rowCount: number | null = rows.length) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount } as never; } } };
};
const stored = { id: 'o1', tenant_id: 't1', registration_id: 'r1', code_hash: 'h'.repeat(64), issued_at: new Date('2026-12-27T10:00:00.000Z'), expires_at: new Date('2026-12-27T10:05:00.000Z'), tries: 0, locked_until: null, status: 'issued' };
const row = (over: Record<string, unknown> = {}) => ({ id: 'o1', tenant_id: 't1', registration_id: 'r1', code_hash: 'h'.repeat(64), issued_at: '2026-12-27T10:00:00.000Z', expires_at: '2026-12-27T10:05:00.000Z', tries: 0, locked_until: null, status: 'issued', ...over }) as never;
const AT = '2026-12-27T10:01:00.000Z';

describe('DatabaseOneTimeCodeRepository', () => {
  it('is a OneTimeCodeRepository', () => {
    expect(new DatabaseOneTimeCodeRepository(runnerOf([]).runner)).toBeInstanceOf(OneTimeCodeRepository);
  });

  it('insert uses nine bindings and gives the stored row with its dates as text; a row for another tenant is refused', async () => {
    const a = runnerOf([stored]);
    const out = await new DatabaseOneTimeCodeRepository(a.runner).insert('t1', row());
    expect([out.issued_at, out.expires_at, out.locked_until]).toEqual(['2026-12-27T10:00:00.000Z', '2026-12-27T10:05:00.000Z', null]);
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO one_time_code \(id, tenant_id, registration_id, code_hash,.*status\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8, \$9\) RETURNING/);
    expect(a.calls[0]!.bindings).toHaveLength(9);
    await expect(new DatabaseOneTimeCodeRepository(runnerOf([stored]).runner).insert('t2', row())).rejects.toThrow(/another tenant/);
  });

  it('latestFor filters by tenant first, takes the newest and gives a row or nothing', async () => {
    const a = runnerOf([{ ...stored, locked_until: new Date('2026-12-27T10:30:00.000Z'), status: 'locked' }]);
    const out = await new DatabaseOneTimeCodeRepository(a.runner).latestFor('t1', "x'; drop table one_time_code;--");
    expect([out?.status, out?.locked_until]).toEqual(['locked', '2026-12-27T10:30:00.000Z']);
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND registration_id = \$2 ORDER BY issued_at DESC LIMIT 1$/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(await new DatabaseOneTimeCodeRepository(runnerOf([]).runner).latestFor('t1', 'x')).toBeUndefined();
  });

  it('supersedeOlder and markUnsent are conditional updates that hold the expected state', async () => {
    const a = runnerOf([], 1);
    const repo = new DatabaseOneTimeCodeRepository(a.runner);
    expect(await repo.supersedeOlder('t1', 'r1')).toBe(1);
    expect(a.calls[0]!.sql).toBe("UPDATE one_time_code SET status = 'superseded' WHERE tenant_id = $1 AND registration_id = $2 AND status = 'issued'");
    expect(await repo.markUnsent('t1', 'o1')).toBe(1);
    expect(a.calls[1]!.sql).toBe("UPDATE one_time_code SET status = 'unsent' WHERE tenant_id = $1 AND id = $2 AND status = 'issued'");
    expect(await new DatabaseOneTimeCodeRepository(runnerOf([], null).runner).markUnsent('t1', 'o1')).toBe(0);
  });

  it('addTry is one update that counts the try, locks at the limit and only touches an issued code', async () => {
    const a = runnerOf([{ tries: 3, status: 'locked' }]);
    expect(await new DatabaseOneTimeCodeRepository(a.runner).addTry('t1', 'o1', 3, '2026-12-27T10:16:00.000Z')).toEqual({ tries: 3, locked: true });
    expect(a.calls[0]!.sql).toContain('SET tries = tries + 1');
    expect(a.calls[0]!.sql).toContain("WHERE tenant_id = $1 AND id = $2 AND status = 'issued'");
    expect(a.calls[0]!.bindings).toEqual(['t1', 'o1', 3, '2026-12-27T10:16:00.000Z']);
    expect(await new DatabaseOneTimeCodeRepository(runnerOf([{ tries: '2', status: 'issued' }]).runner).addTry('t1', 'o1', 3, 'x')).toEqual({ tries: 2, locked: false });
    expect(await new DatabaseOneTimeCodeRepository(runnerOf([]).runner).addTry('t1', 'o1', 3, 'x')).toBeUndefined();
  });

  it('markUsedIfOpen holds issued, not expired and not locked in the one update, so one caller wins', async () => {
    const a = runnerOf([], 1);
    expect(await new DatabaseOneTimeCodeRepository(a.runner).markUsedIfOpen('t1', 'o1', '2026-12-27T10:01:00.000Z')).toBe(1);
    expect(a.calls[0]!.sql).toContain("SET status = 'used'");
    for (const part of ["status = 'issued'", 'expires_at > $3::timestamptz', 'locked_until IS NULL OR locked_until <= $3::timestamptz']) expect(a.calls[0]!.sql).toContain(part);
    expect(a.calls[0]!.bindings).toEqual(['t1', 'o1', '2026-12-27T10:01:00.000Z']);
    expect(await new DatabaseOneTimeCodeRepository(runnerOf([], 0).runner).markUsedIfOpen('t1', 'o1', 'x')).toBe(0);
  });
});
