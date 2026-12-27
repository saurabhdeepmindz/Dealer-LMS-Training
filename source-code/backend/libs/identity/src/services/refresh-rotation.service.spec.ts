/**
 * @file    refresh-rotation.service.spec.ts
 * @module  Identity
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-03
 * @tc      TC-PLT01-010-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a refresh value works once. The next pair is issued; the same value used again (or at the same moment) ends the
 * whole sign-in and is refused with the fixed 401 answer.
 */
import { describe, expect, it } from 'vitest';
import { RefreshReuseException } from '../errors/refresh-reuse.exception.js';
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import { InMemorySessionRepository } from '../repositories/session/in-memory.fakes.js';
import { RefreshRotation } from './refresh-rotation.service.js';
import { SessionService } from './session.service.js';
import type { SessionEnder } from './session.service.js';

const START = Date.parse('2026-12-27T10:00:00.000Z');
const limits = { idleSeconds: 900, absoluteSeconds: 28800 };

function setup() {
  const clock = { t: START };
  const repo = new InMemorySessionRepository();
  const ended: { target: unknown; reason: string }[] = [];
  const ender: SessionEnder = {
    async end(target, reason) {
      ended.push({ target, reason });
      if ('familyId' in target) await repo.revokeFamily(target.tenantId, target.familyId, reason);
    },
  };
  let n = 0;
  const hash = (v: string) => Buffer.from(v).toString('hex').padStart(64, '0').slice(-64);
  const tokens = {
    async create() { n += 1; const value = `refresh-${n}`; return { value, stored: hash(value) }; },
    async hashForStore(v: string) { return hash(v); },
  };
  const access = { async issue(i: { sessionId: string }) { return `access-${i.sessionId}`; } };
  // One transaction at a time (the row lock): the next waits for the one before.
  let tail: Promise<unknown> = Promise.resolve();
  const tx = { run<T>(work: () => Promise<T>): Promise<T> { const next = tail.then(work, work); tail = next.catch(() => undefined); return next; } };
  const sessions = new SessionService(repo, tokens, access, ender, () => clock.t, limits);
  const rotation = new RefreshRotation(repo, tokens, access, ender, tx, () => clock.t, limits);
  return { clock, repo, ended, sessions, rotation };
}
const signIn = { tenantId: 't-1', ownerId: 'u-1', audience: 'customer-api' };

describe('RefreshRotation.rotate', () => {
  it('marks the presented value used and issues the next refresh value and access token in the same family', async () => {
    const { repo, sessions, rotation, clock } = setup();
    const first = await sessions.issue(signIn);
    clock.t = START + 60_000;
    const next = await rotation.rotate('t-1', first.refreshValue, 'customer-api');
    expect(next.familyId).toBe(first.familyId);
    expect(next.sessionId).not.toBe(first.sessionId);
    expect(next.refreshValue).not.toBe(first.refreshValue);
    expect(next.accessToken).toBe(`access-${next.sessionId}`);
    expect((await repo.findById('t-1', first.sessionId))?.status).toBe('used');
    expect((await repo.findById('t-1', next.sessionId))?.status).toBe('active');
    expect((await repo.listActive('t-1', 'u-1')).map((s) => s.id)).toEqual([next.sessionId]);
  });

  it('keeps the absolute end of the sign-in (rotation does not extend the longest time)', async () => {
    const { repo, sessions, rotation, clock } = setup();
    const first = await sessions.issue(signIn);
    clock.t = START + 600_000;
    const next = await rotation.rotate('t-1', first.refreshValue, 'customer-api');
    expect((await repo.findById('t-1', next.sessionId))?.absolute_expires_at).toBe('2026-12-27T18:00:00.000Z');
  });

  it('a value used a second time ends the whole sign-in (reason reuse) and is refused with the fixed answer', async () => {
    const { repo, ended, sessions, rotation } = setup();
    const first = await sessions.issue(signIn);
    const next = await rotation.rotate('t-1', first.refreshValue, 'customer-api');
    await expect(rotation.rotate('t-1', first.refreshValue, 'customer-api')).rejects.toBeInstanceOf(RefreshReuseException);
    expect(ended).toEqual([{ target: { tenantId: 't-1', familyId: first.familyId }, reason: 'reuse' }]);
    expect((await repo.findById('t-1', next.sessionId))?.status).toBe('revoked');
    expect(await repo.listActive('t-1', 'u-1')).toEqual([]);
  });

  it('two requests with the same value at the same moment: one wins, one new session, the other is refused as a reuse', async () => {
    const { repo, ended, sessions, rotation } = setup();
    const first = await sessions.issue(signIn);
    const results = await Promise.allSettled([
      rotation.rotate('t-1', first.refreshValue, 'customer-api'),
      rotation.rotate('t-1', first.refreshValue, 'customer-api'),
    ]);
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    const lost = results.find((r) => r.status === 'rejected') as PromiseRejectedResult;
    expect(lost.reason).toBeInstanceOf(RefreshReuseException);
    expect([...repo.rows.values()]).toHaveLength(2);
    expect(ended.map((e) => e.reason)).toEqual(['reuse']);
  });

  it('refuses an unknown value, or one of another tenant, with the session-ended answer', async () => {
    const { sessions, rotation } = setup();
    const first = await sessions.issue(signIn);
    await expect(rotation.rotate('t-1', 'never-issued', 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(rotation.rotate('t-2', first.refreshValue, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('refuses a value of a session that is already revoked (signed out) and does not issue anything', async () => {
    const { repo, sessions, rotation } = setup();
    const first = await sessions.issue(signIn);
    await repo.revokeFamily('t-1', first.familyId, 'sign-out');
    await expect(rotation.rotate('t-1', first.refreshValue, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    expect([...repo.rows.values()]).toHaveLength(1);
  });

  it('refuses an idle session (ends it, reason idle-timeout) and one past its absolute time', async () => {
    const a = setup();
    const f1 = await a.sessions.issue(signIn);
    a.clock.t = START + 901_000;
    await expect(a.rotation.rotate('t-1', f1.refreshValue, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    expect(a.ended.map((e) => e.reason)).toEqual(['idle-timeout']);

    const b = setup();
    let cur = await b.sessions.issue(signIn);
    for (let t = START + 600_000; t < START + 28_800_000; t += 600_000) { b.clock.t = t; cur = await b.rotation.rotate('t-1', cur.refreshValue, 'customer-api'); }
    b.clock.t = START + 28_800_000;
    await expect(b.rotation.rotate('t-1', cur.refreshValue, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    expect(b.ended.at(-1)?.reason).toBe('absolute-timeout');
  });

  it('refuses a missing tenant, value or audience', async () => {
    const { rotation } = setup();
    for (const [t, v, a] of [['', 'v', 'a'], ['t-1', '', 'a'], ['t-1', 'v', '']] as [string, string, string][]) await expect(rotation.rotate(t, v, a)).rejects.toThrow();
  });

  it('never stores or returns the old value in the new row', async () => {
    const { repo, sessions, rotation } = setup();
    const first = await sessions.issue(signIn);
    const next = await rotation.rotate('t-1', first.refreshValue, 'customer-api');
    expect(JSON.stringify([...repo.rows.values()])).not.toContain(next.refreshValue);
    expect(JSON.stringify([...repo.rows.values()])).not.toContain(first.refreshValue);
  });
});
