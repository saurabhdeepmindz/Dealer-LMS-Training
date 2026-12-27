/**
 * @file    database.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-09
 * @tc      TC-CUS07-001-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository makes the next number with one statement that adds one under the row lock of the unique key (so two at once never get the same
 * number), sends every value as a binding and takes the tenant from its own argument. Tested as SQL text with a recording runner (no database here).
 */
import { describe, expect, it } from 'vitest';
import { SerialCounterRepository } from './contract.js';
import { DatabaseSerialCounterRepository } from './database.js';

const runnerOf = (rows: unknown[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount: rows.length } as never; } } };
};

describe('DatabaseSerialCounterRepository', () => {
  it('is a SerialCounterRepository', () => {
    expect(new DatabaseSerialCounterRepository(runnerOf([]).runner)).toBeInstanceOf(SerialCounterRepository);
  });

  it('TC-CUS07-001-S01 next is one insert that adds one on the unique key, with the tenant and the year as bindings', async () => {
    const a = runnerOf([{ last_value: 7 }]);
    expect(await new DatabaseSerialCounterRepository(a.runner).next('t1', 2027)).toBe(7);
    expect(a.calls).toHaveLength(1);
    expect(a.calls[0]!.sql).toBe('INSERT INTO certificate_serial_counter (tenant_id, year, last_value) VALUES ($1, $2, 1) ON CONFLICT (tenant_id, year) DO UPDATE SET last_value = certificate_serial_counter.last_value + 1 RETURNING last_value');
    expect(a.calls[0]!.bindings).toEqual(['t1', 2027]);
  });

  it('no query text is built from input (a hostile tenant text is only a binding)', async () => {
    const a = runnerOf([{ last_value: 1 }]);
    await new DatabaseSerialCounterRepository(a.runner).next("t1'; drop table certificate;--", 2027);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(a.calls[0]!.sql).not.toMatch(/\$\{/);
    expect(a.calls[0]!.bindings[0]).toBe("t1'; drop table certificate;--");
  });

  it('refuses a bad year or tenant before any query, and an answer that is not a number from 1', async () => {
    const a = runnerOf([{ last_value: 0 }]);
    const repo = new DatabaseSerialCounterRepository(a.runner);
    await expect(repo.next('', 2027)).rejects.toThrow(/tenant/);
    await expect(repo.next('t1', 20)).rejects.toThrow(/year/);
    expect(a.calls).toHaveLength(0);
    await expect(repo.next('t1', 2027)).rejects.toThrow(/answer/);
    await expect(new DatabaseSerialCounterRepository(runnerOf([]).runner).next('t1', 2027)).rejects.toThrow(/answer/);
  });
});
