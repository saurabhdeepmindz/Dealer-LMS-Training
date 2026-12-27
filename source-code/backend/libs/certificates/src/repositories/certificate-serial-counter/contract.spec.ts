/**
 * @file    contract.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-09
 * @tc      TC-CUS07-001-S01
 * @ac      AC-US-CUS07-001-08
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the serial counter contract, run against the in-memory stand-in with two tenants: the next number of a tenant and year is one more than the last, two calls
 * at the same moment never give the same number, a new year starts again, and one tenant's counter never moves another's.
 */
import { describe, expect, it } from 'vitest';
import { SerialCounterRepository } from './contract.js';
import { InMemorySerialCounterRepository } from './in-memory.fakes.js';

describe('SerialCounterRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemorySerialCounterRepository()).toBeInstanceOf(SerialCounterRepository);
  });

  it('gives 1, 2, 3 for a tenant and year', async () => {
    const repo = new InMemorySerialCounterRepository();
    expect([await repo.next('t1', 2027), await repo.next('t1', 2027), await repo.next('t1', 2027)]).toEqual([1, 2, 3]);
  });

  it('TC-CUS07-001-S01 gives fifty calls made at the same moment fifty different numbers', async () => {
    const repo = new InMemorySerialCounterRepository();
    const got = await Promise.all(Array.from({ length: 50 }, () => repo.next('t1', 2027)));
    expect(new Set(got).size).toBe(50);
    expect(Math.max(...got)).toBe(50);
  });

  it('starts again at 1 in a new year and keeps each year apart', async () => {
    const repo = new InMemorySerialCounterRepository();
    await repo.next('t1', 2027);
    await repo.next('t1', 2027);
    expect(await repo.next('t1', 2028)).toBe(1);
    expect(await repo.next('t1', 2027)).toBe(3);
  });

  it('never moves the counter of another tenant', async () => {
    const repo = new InMemorySerialCounterRepository();
    await repo.next('t1', 2027);
    await repo.next('t1', 2027);
    expect(await repo.next('t2', 2027)).toBe(1);
    expect(await repo.next('t1', 2027)).toBe(3);
  });

  it('refuses a missing tenant and a year that is not a whole number of four digits', async () => {
    const repo = new InMemorySerialCounterRepository();
    await expect(repo.next('', 2027)).rejects.toThrow(/tenant/);
    for (const year of [1999.5, 99, 10000, Number.NaN, '2027' as never]) await expect(repo.next('t1', year), String(year)).rejects.toThrow(/year/);
  });
});
