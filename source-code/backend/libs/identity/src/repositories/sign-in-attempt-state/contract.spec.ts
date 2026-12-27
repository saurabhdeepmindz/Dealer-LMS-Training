/**
 * @file    contract.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-02
 * @tc      TC-PLT01-009-S01
 * @ac      AC-US-PLT01-009-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the count of failed sign-ins works on the in-memory fake the same way the database does: it counts inside a window,
 * sets the lock at the limit, keeps tenants and accounts apart, and can be reset.
 */
import { describe, expect, it } from 'vitest';
import { SignInAttemptStateRepository } from './contract.js';
import { InMemorySignInAttemptStateRepository } from './in-memory.fakes.js';

const at = (min: number): string => new Date(Date.UTC(2026, 11, 27, 10, min)).toISOString();
const fail = (repo: InMemorySignInAttemptStateRepository, min: number, over: Record<string, unknown> = {}) =>
  repo.increment({ tenantId: 't1', accountId: 'a1', at: at(min), windowStart: at(min - 15), maxFailures: 3, lockedUntil: at(min + 30), ...over } as never);

describe('SignInAttemptStateRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemorySignInAttemptStateRepository()).toBeInstanceOf(SignInAttemptStateRepository);
  });

  it('finds nothing for an account that never failed', async () => {
    expect(await new InMemorySignInAttemptStateRepository().find('t1', 'a1')).toBeUndefined();
  });

  it('counts failures inside the window and sets the lock at the limit, not before', async () => {
    const repo = new InMemorySignInAttemptStateRepository();
    expect((await fail(repo, 0)).failed_count).toBe(1);
    expect((await fail(repo, 1)).locked_until).toBeNull();
    const third = await fail(repo, 2);
    expect(third.failed_count).toBe(3);
    expect(third.locked_until).toBe(at(32));
  });

  it('starts the count again when the last failure is older than the window', async () => {
    const repo = new InMemorySignInAttemptStateRepository();
    await fail(repo, 0);
    await fail(repo, 1);
    expect((await fail(repo, 40)).failed_count).toBe(1);
  });

  it('keeps tenants and accounts apart', async () => {
    const repo = new InMemorySignInAttemptStateRepository();
    await fail(repo, 0);
    expect(await repo.find('t2', 'a1')).toBeUndefined();
    expect(await repo.find('t1', 'a2')).toBeUndefined();
    expect((await repo.find('t1', 'a1'))?.failed_count).toBe(1);
  });

  it('reset clears the count and the lock', async () => {
    const repo = new InMemorySignInAttemptStateRepository();
    await fail(repo, 0, { maxFailures: 1 });
    expect((await repo.find('t1', 'a1'))?.locked_until).not.toBeNull();
    await repo.reset('t1', 'a1');
    expect(await repo.find('t1', 'a1')).toBeUndefined();
  });
});
