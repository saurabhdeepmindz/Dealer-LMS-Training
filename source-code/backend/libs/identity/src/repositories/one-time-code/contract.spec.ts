/**
 * @file    contract.spec.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the code repository stores the keyed hash only, allows one issued code per registration, finds the newest, counts a wrong try once per call and locks at the limit, lets one caller win the use of a code, and never shows the rows of another tenant.
 */
import { describe, expect, it } from 'vitest';
import { OneTimeCodeRepository } from './contract.js';
import { InMemoryOneTimeCodeRepository } from './in-memory.fakes.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'o1', tenant_id: 't1', registration_id: 'r1', code_hash: 'h'.repeat(64), issued_at: '2026-12-27T10:00:00.000Z', expires_at: '2026-12-27T10:05:00.000Z', tries: 0, locked_until: null, status: 'issued', ...over }) as never;
const AT = '2026-12-27T10:01:00.000Z';

describe('OneTimeCodeRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryOneTimeCodeRepository()).toBeInstanceOf(OneTimeCodeRepository);
  });

  it('stores a code and finds the newest code of the registration whatever its status', async () => {
    const repo = new InMemoryOneTimeCodeRepository();
    await repo.insert('t1', row());
    await repo.supersedeOlder('t1', 'r1');
    await repo.insert('t1', row({ id: 'o2', issued_at: '2026-12-27T10:02:00.000Z', expires_at: '2026-12-27T10:07:00.000Z' }));
    expect((await repo.latestFor('t1', 'r1'))?.id).toBe('o2');
    expect(await repo.latestFor('t1', 'other')).toBeUndefined();
  });

  it('allows one issued code per registration: the older one must be superseded first', async () => {
    const repo = new InMemoryOneTimeCodeRepository();
    await repo.insert('t1', row());
    await expect(repo.insert('t1', row({ id: 'o2' }))).rejects.toThrow(/already has an issued code/);
    expect(await repo.supersedeOlder('t1', 'r1')).toBe(1);
    expect(await repo.supersedeOlder('t1', 'r1')).toBe(0);
    await repo.insert('t1', row({ id: 'o2' }));
    await expect(repo.insert('t1', row({ id: 'o2', registration_id: 'r2' }))).rejects.toThrow(/already exists/);
  });

  it('never shows or takes a row of another tenant', async () => {
    const repo = new InMemoryOneTimeCodeRepository();
    await repo.insert('t1', row());
    expect(await repo.latestFor('t2', 'r1')).toBeUndefined();
    await expect(repo.insert('t2', row({ id: 'o9' }))).rejects.toThrow(/another tenant/);
    expect(await repo.supersedeOlder('t2', 'r1')).toBe(0);
    expect(await repo.addTry('t2', 'o1', 5, AT)).toBeUndefined();
    expect(await repo.markUsedIfOpen('t2', 'o1', AT)).toBe(0);
    expect(await repo.markUnsent('t2', 'o1')).toBe(0);
    expect((await repo.latestFor('t1', 'r1'))?.status).toBe('issued');
  });

  it('counts each wrong try and locks the code when the tries reach the limit', async () => {
    const repo = new InMemoryOneTimeCodeRepository();
    await repo.insert('t1', row());
    const lock = '2026-12-27T10:16:00.000Z';
    expect(await repo.addTry('t1', 'o1', 3, lock)).toEqual({ tries: 1, locked: false });
    expect(await repo.addTry('t1', 'o1', 3, lock)).toEqual({ tries: 2, locked: false });
    expect(await repo.addTry('t1', 'o1', 3, lock)).toEqual({ tries: 3, locked: true });
    const code = await repo.latestFor('t1', 'r1');
    expect([code?.status, code?.locked_until, code?.tries]).toEqual(['locked', lock, 3]);
    expect(await repo.addTry('t1', 'o1', 3, lock)).toBeUndefined();
  });

  it('lets one caller win the use of a code: the second gets nothing', async () => {
    const repo = new InMemoryOneTimeCodeRepository();
    await repo.insert('t1', row());
    expect(await repo.markUsedIfOpen('t1', 'o1', AT)).toBe(1);
    expect(await repo.markUsedIfOpen('t1', 'o1', AT)).toBe(0);
    expect((await repo.latestFor('t1', 'r1'))?.status).toBe('used');
  });

  it('does not use a code that has expired, is locked or is not issued', async () => {
    const repo = new InMemoryOneTimeCodeRepository();
    await repo.insert('t1', row());
    expect(await repo.markUsedIfOpen('t1', 'o1', '2026-12-27T10:05:00.000Z')).toBe(0);
    await repo.addTry('t1', 'o1', 1, '2026-12-27T10:30:00.000Z');
    expect(await repo.markUsedIfOpen('t1', 'o1', AT)).toBe(0);
    expect(await repo.markUnsent('t1', 'o1')).toBe(0);
  });

  it('marks an issued code unsent once', async () => {
    const repo = new InMemoryOneTimeCodeRepository();
    await repo.insert('t1', row());
    expect(await repo.markUnsent('t1', 'o1')).toBe(1);
    expect(await repo.markUnsent('t1', 'o1')).toBe(0);
    expect(await repo.markUsedIfOpen('t1', 'o1', AT)).toBe(0);
  });
});
