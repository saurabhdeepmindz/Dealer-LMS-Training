/**
 * @file    lockout.policy.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-01
 * @tc      TC-PLT01-009-S01
 * @ac      AC-US-PLT01-009-01
 * @owasp   A07 AC-SEC-PLT-39
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: after the stated number of failed sign-ins the account is locked for the stated time, the lock ends by itself, an
 * administrator can unlock it, and each lock and unlock is written to the audit trail.
 */
import { describe, expect, it } from 'vitest';
import { InMemorySignInAttemptStateRepository } from '../repositories/sign-in-attempt-state/index.js';
import { LockoutPolicy } from './lockout.policy.js';

const SETTINGS = { maxFailures: 3, windowSeconds: 900, lockSeconds: 1800 };
function make(startMs = Date.UTC(2026, 11, 27, 10, 0, 0)) {
  const repo = new InMemorySignInAttemptStateRepository();
  const events: { kind: string; what: string; actorId?: string; tenantId?: string }[] = [];
  const clock = { now: startMs };
  const policy = new LockoutPolicy(repo, () => SETTINGS, { record: async (e) => void events.push(e) }, () => clock.now);
  return { policy, repo, events, clock };
}
const minutes = (n: number): number => n * 60_000;

describe('LockoutPolicy.recordFailure', () => {
  it('does not lock before the stated number of failures', async () => {
    const { policy } = make();
    await policy.recordFailure('t1', 'a1');
    await policy.recordFailure('t1', 'a1');
    expect(await policy.isLocked('t1', 'a1')).toBe(false);
  });

  it('locks at the stated number of failures, for the stated time', async () => {
    const { policy, repo, clock } = make();
    for (let i = 0; i < 3; i += 1) await policy.recordFailure('t1', 'a1');
    expect(await policy.isLocked('t1', 'a1')).toBe(true);
    expect((await repo.find('t1', 'a1'))?.locked_until).toBe(new Date(clock.now + 1800 * 1000).toISOString());
  });

  it('starts the count again when the last failure is older than the window', async () => {
    const { policy, clock } = make();
    await policy.recordFailure('t1', 'a1');
    await policy.recordFailure('t1', 'a1');
    clock.now += minutes(16);
    await policy.recordFailure('t1', 'a1');
    expect(await policy.isLocked('t1', 'a1')).toBe(false);
  });

  it('writes one audit line when the lock is set, without a password or a name', async () => {
    const { policy, events } = make();
    for (let i = 0; i < 3; i += 1) await policy.recordFailure('t1', 'a1');
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ kind: 'action', tenantId: 't1', actorId: 'a1' });
    expect(events[0]!.what).toMatch(/locked after 3 failed sign-ins/);
  });

  it('keeps accounts and tenants apart', async () => {
    const { policy } = make();
    for (let i = 0; i < 3; i += 1) await policy.recordFailure('t1', 'a1');
    expect(await policy.isLocked('t1', 'a2')).toBe(false);
    expect(await policy.isLocked('t2', 'a1')).toBe(false);
  });

  it('works the same at 23:00 local time (the lock time is exact seconds from the clock, not a calendar day)', async () => {
    const { policy, repo, clock } = make(new Date(2026, 11, 27, 23, 0, 0).getTime());
    for (let i = 0; i < 3; i += 1) await policy.recordFailure('t1', 'a1');
    expect(Date.parse((await repo.find('t1', 'a1'))!.locked_until!)).toBe(clock.now + 1800 * 1000);
    clock.now += 1800 * 1000 - 1;
    expect(await policy.isLocked('t1', 'a1')).toBe(true);
  });

  it('refuses an empty tenant or account', async () => {
    const { policy } = make();
    await expect(policy.recordFailure('', 'a1')).rejects.toThrow(/tenant and an account/);
    await expect(policy.recordFailure('t1', ' ')).rejects.toThrow(/tenant and an account/);
  });
});

describe('LockoutPolicy.isLocked and the end of the lock', () => {
  it('is free again when the lock time has passed, and the count is cleared', async () => {
    const { policy, repo, clock } = make();
    for (let i = 0; i < 3; i += 1) await policy.recordFailure('t1', 'a1');
    clock.now += 1800 * 1000;
    expect(await policy.isLocked('t1', 'a1')).toBe(false);
    expect(await repo.find('t1', 'a1')).toBeUndefined();
  });

  it('is not locked for an account that never failed', async () => {
    expect(await make().policy.isLocked('t1', 'nobody')).toBe(false);
  });
});

describe('LockoutPolicy.unlock', () => {
  it('lets an administrator unlock the account before the time ends, and writes who did it', async () => {
    const { policy, events } = make();
    for (let i = 0; i < 3; i += 1) await policy.recordFailure('t1', 'a1');
    await policy.unlock('t1', 'a1', 'admin-9');
    expect(await policy.isLocked('t1', 'a1')).toBe(false);
    const last = events[events.length - 1]!;
    expect(last).toMatchObject({ kind: 'action', actorId: 'admin-9', tenantId: 't1' });
    expect(last.what).toMatch(/unlocked/);
  });
});

describe('LockoutPolicy settings', () => {
  it('refuses a limit, window or lock time that is not a whole number above zero', async () => {
    const repo = new InMemorySignInAttemptStateRepository();
    for (const bad of [{ ...SETTINGS, maxFailures: 0 }, { ...SETTINGS, windowSeconds: -1 }, { ...SETTINGS, lockSeconds: 1.5 }]) {
      await expect(new LockoutPolicy(repo, () => bad, { record: async () => undefined }, () => 0).isLocked('t', 'a')).rejects.toThrow(/settings/);
    }
  });
});
