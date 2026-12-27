/**
 * @file    contract.spec.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: SessionRepository: the in-memory fake keeps the same promises as the database (one winner when a refresh value is taken, revoke a whole family, list only active sessions).
 */
import { describe, expect, it } from 'vitest';
import { Session } from '../../models/session.model.js';
import { SessionRepository } from './contract.js';
import { InMemorySessionRepository } from './in-memory.fakes.js';

const make = (over: Record<string, unknown> = {}) =>
  Session.from({
    id: 's-1', tenant_id: 't-1', owner_id: 'u-1', family_id: 'f-1', refresh_hash: 'a'.repeat(64), status: 'active',
    issued_at: '2026-12-27T10:00:00.000Z', last_seen_at: '2026-12-27T10:00:00.000Z', absolute_expires_at: '2026-12-27T18:00:00.000Z', ended_reason: null, ...over,
  } as never);

describe('SessionRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemorySessionRepository()).toBeInstanceOf(SessionRepository);
  });

  it('inserts and finds by id inside the tenant only; a repeated id is refused', async () => {
    const repo = new InMemorySessionRepository();
    await repo.insert(make());
    expect((await repo.findById('t-1', 's-1'))?.owner_id).toBe('u-1');
    expect(await repo.findById('t-2', 's-1')).toBeUndefined();
    await expect(repo.insert(make())).rejects.toThrow(/already/);
  });

  it('locks (finds) by refresh hash inside the tenant only', async () => {
    const repo = new InMemorySessionRepository();
    await repo.insert(make());
    expect((await repo.lockByRefreshHash('t-1', 'a'.repeat(64)))?.id).toBe('s-1');
    expect(await repo.lockByRefreshHash('t-2', 'a'.repeat(64))).toBeUndefined();
    expect(await repo.lockByRefreshHash('t-1', 'b'.repeat(64))).toBeUndefined();
  });

  it('markUsed succeeds once for an active session and then says false', async () => {
    const repo = new InMemorySessionRepository();
    await repo.insert(make());
    expect(await repo.markUsed('t-1', 's-1')).toBe(true);
    expect(await repo.markUsed('t-1', 's-1')).toBe(false);
    expect((await repo.findById('t-1', 's-1'))?.status).toBe('used');
  });

  it('revokeFamily ends every session of the family with the reason and returns how many changed', async () => {
    const repo = new InMemorySessionRepository();
    await repo.insert(make());
    await repo.insert(make({ id: 's-2', refresh_hash: 'b'.repeat(64), status: 'used' }));
    await repo.insert(make({ id: 's-3', family_id: 'f-2', refresh_hash: 'c'.repeat(64) }));
    expect(await repo.revokeFamily('t-1', 'f-1', 'sign-out')).toBe(2);
    expect(await repo.revokeFamily('t-1', 'f-1', 'sign-out')).toBe(0);
    const s1 = await repo.findById('t-1', 's-1');
    expect(s1?.status).toBe('revoked');
    expect(s1?.ended_reason).toBe('sign-out');
    expect((await repo.findById('t-1', 's-3'))?.status).toBe('active');
  });

  it('lists only the active sessions of the owner in the tenant', async () => {
    const repo = new InMemorySessionRepository();
    await repo.insert(make());
    await repo.insert(make({ id: 's-2', refresh_hash: 'b'.repeat(64), status: 'used' }));
    await repo.insert(make({ id: 's-3', owner_id: 'u-2', refresh_hash: 'c'.repeat(64) }));
    await repo.insert(make({ id: 's-4', tenant_id: 't-2', refresh_hash: 'd'.repeat(64) }));
    expect((await repo.listActive('t-1', 'u-1')).map((s) => s.id)).toEqual(['s-1']);
  });

  it('touch moves the last seen time of an active session only', async () => {
    const repo = new InMemorySessionRepository();
    await repo.insert(make());
    await repo.touch('t-1', 's-1', '2026-12-27T10:30:00.000Z');
    expect((await repo.findById('t-1', 's-1'))?.last_seen_at).toBe('2026-12-27T10:30:00.000Z');
    await repo.markUsed('t-1', 's-1');
    await repo.touch('t-1', 's-1', '2026-12-27T11:00:00.000Z');
    expect((await repo.findById('t-1', 's-1'))?.last_seen_at).toBe('2026-12-27T10:30:00.000Z');
  });

  it('listExpired finds active sessions past the idle cutoff or the absolute time, up to the limit', async () => {
    const repo = new InMemorySessionRepository();
    await repo.insert(make());
    await repo.insert(make({ id: 's-2', refresh_hash: 'b'.repeat(64), last_seen_at: '2026-12-27T12:00:00.000Z' }));
    await repo.insert(make({ id: 's-3', refresh_hash: 'c'.repeat(64), last_seen_at: '2026-12-27T12:00:00.000Z', absolute_expires_at: '2026-12-27T12:30:00.000Z' }));
    const found = await repo.listExpired('t-1', '2026-12-27T11:00:00.000Z', '2026-12-27T13:00:00.000Z', 10);
    expect(found.map((s) => s.id).sort()).toEqual(['s-1', 's-3']);
    expect(await repo.listExpired('t-1', '2026-12-27T11:00:00.000Z', '2026-12-27T13:00:00.000Z', 1)).toHaveLength(1);
  });
});

/** Added by US-CUS02-003 (ST-CUS02-003-BE-05): the idle sweep reads the sessions that were quiet since before a cutoff. */
describe('SessionRepository.listIdleBefore (in-memory, two tenants)', () => {
  const seed = async () => {
    const repo = new InMemorySessionRepository();
    await repo.insert(make({ id: 'a1', refresh_hash: '1'.repeat(64), last_seen_at: '2026-12-27T09:00:00.000Z', issued_at: '2026-12-27T08:00:00.000Z' }));
    await repo.insert(make({ id: 'a2', refresh_hash: '2'.repeat(64), last_seen_at: '2026-12-27T09:30:00.000Z', issued_at: '2026-12-27T08:10:00.000Z' }));
    await repo.insert(make({ id: 'a3', refresh_hash: '3'.repeat(64), last_seen_at: '2026-12-27T11:30:00.000Z' }));
    await repo.insert(make({ id: 'a4', refresh_hash: '4'.repeat(64), last_seen_at: '2026-12-27T09:00:00.000Z', status: 'revoked', ended_reason: 'sign-out' }));
    await repo.insert(make({ id: 'a5', refresh_hash: '5'.repeat(64), last_seen_at: '2026-12-27T09:00:00.000Z', status: 'used' }));
    await repo.insert(make({ id: 'b1', tenant_id: 't-2', refresh_hash: '6'.repeat(64), last_seen_at: '2026-12-27T08:00:00.000Z' }));
    return repo;
  };

  it('finds the active sessions of the tenant last seen before the cutoff, quietest first', async () => {
    const repo = await seed();
    expect((await repo.listIdleBefore('t-1', '2026-12-27T11:00:00.000Z', 10)).map((s) => s.id)).toEqual(['a1', 'a2']);
  });

  it('never shows a revoked or used session, or a session seen exactly at the cutoff', async () => {
    const repo = await seed();
    expect((await repo.listIdleBefore('t-1', '2026-12-27T09:00:00.000Z', 10)).map((s) => s.id)).toEqual([]);
    expect((await repo.listIdleBefore('t-1', '2026-12-27T09:00:00.001Z', 10)).map((s) => s.id)).toEqual(['a1']);
  });

  it('never shows the rows of another tenant', async () => {
    const repo = await seed();
    expect((await repo.listIdleBefore('t-1', '2026-12-27T12:00:00.000Z', 10)).every((s) => s.tenant_id === 't-1')).toBe(true);
    expect((await repo.listIdleBefore('t-2', '2026-12-27T12:00:00.000Z', 10)).map((s) => s.id)).toEqual(['b1']);
    expect(await repo.listIdleBefore('t-3', '2026-12-27T12:00:00.000Z', 10)).toEqual([]);
  });

  it('stops at the limit and refuses a limit that is not a whole number from 1 up', async () => {
    const repo = await seed();
    expect(await repo.listIdleBefore('t-1', '2026-12-27T12:00:00.000Z', 2)).toHaveLength(2);
    for (const bad of [0, -1, 1.5, Number.NaN]) await expect(repo.listIdleBefore('t-1', '2026-12-27T12:00:00.000Z', bad)).rejects.toThrow('limit');
  });
});
