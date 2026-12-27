/**
 * @file    session.service.spec.ts
 * @module  Identity
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-02
 * @tc      TC-PLT01-010-S01, TC-PLT01-010-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a sign-in makes a new session (and ends the old one); a request on an idle or old session is refused and the
 * session is ended through the one shared function; a good request moves the last seen time.
 */
import { describe, expect, it } from 'vitest';
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import { InMemorySessionRepository } from '../repositories/session/in-memory.fakes.js';
import { SessionService } from './session.service.js';
import type { SessionEnder } from './session.service.js';

const START = Date.parse('2026-12-27T10:00:00.000Z');
const limits = { idleSeconds: 900, absoluteSeconds: 28800 };

function setup(nowRef = { t: START }) {
  const repo = new InMemorySessionRepository();
  const ended: { target: unknown; reason: string }[] = [];
  const ender: SessionEnder = {
    async end(target, reason) {
      ended.push({ target, reason });
      if ('familyId' in target) await repo.revokeFamily(target.tenantId, target.familyId, reason);
    },
  };
  let n = 0;
  const tokens = { async create() { n += 1; return { value: `refresh-value-${n}`, stored: String(n).padStart(64, '0') }; } };
  const access = { async issue(i: { sessionId: string }) { return `access-for-${i.sessionId}`; } };
  const service = new SessionService(repo, tokens, access, ender, () => nowRef.t, limits);
  return { repo, ended, service, nowRef };
}
const input = { tenantId: 't-1', ownerId: 'u-1', audience: 'customer-api' };

describe('SessionService.issue', () => {
  it('makes a new active session with its own family, a stored hash and the absolute time from the limit', async () => {
    const { repo, service } = setup();
    const out = await service.issue(input);
    const s = await repo.findById('t-1', out.sessionId);
    expect(s?.status).toBe('active');
    expect(s?.refresh_hash).toBe('0'.repeat(63) + '1');
    expect(s?.family_id).toBeTruthy();
    expect(s?.absolute_expires_at).toBe('2026-12-27T18:00:00.000Z');
    expect(out.refreshValue).toBe('refresh-value-1');
    expect(out.accessToken).toBe(`access-for-${out.sessionId}`);
  });

  it('never stores the refresh value itself', async () => {
    const { repo, service } = setup();
    await service.issue(input);
    expect(JSON.stringify([...repo.rows.values()])).not.toContain('refresh-value-1');
    expect([...repo.rows.values()][0]!.refresh_hash).not.toContain('refresh-value');
  });

  it('gives a different session and refresh value on every sign-in', async () => {
    const { service } = setup();
    const a = await service.issue(input);
    const b = await service.issue(input);
    expect(a.sessionId).not.toBe(b.sessionId);
    expect(a.refreshValue).not.toBe(b.refreshValue);
  });

  it('ends the previous session of the caller (sign-in renews the session value) through the shared function', async () => {
    const { repo, ended, service } = setup();
    const first = await service.issue(input);
    const family = (await repo.findById('t-1', first.sessionId))!.family_id;
    await service.issue({ ...input, replacesFamilyId: family });
    expect(ended).toEqual([{ target: { tenantId: 't-1', familyId: family }, reason: 'sign-in-renewed' }]);
    expect((await repo.findById('t-1', first.sessionId))?.status).toBe('revoked');
  });

  it('refuses a missing field', async () => {
    const { service } = setup();
    for (const k of ['tenantId', 'ownerId', 'audience'] as const) await expect(service.issue({ ...input, [k]: '' })).rejects.toThrow();
  });
});

describe('SessionService.validate', () => {
  it('accepts an active session inside both limits and moves its last seen time', async () => {
    const { repo, service, nowRef } = setup();
    const { sessionId } = await service.issue(input);
    nowRef.t = START + 600_000;
    const s = await service.validate('t-1', sessionId);
    expect(s.id).toBe(sessionId);
    expect((await repo.findById('t-1', sessionId))?.last_seen_at).toBe('2026-12-27T10:10:00.000Z');
  });

  it('keeps a session alive by use: ten minutes apart, never idle', async () => {
    const { service, nowRef } = setup();
    const { sessionId } = await service.issue(input);
    for (let i = 1; i <= 5; i += 1) {
      nowRef.t = START + i * 600_000;
      await expect(service.validate('t-1', sessionId)).resolves.toBeDefined();
    }
  });

  it('refuses after the idle limit, ends the session (reason idle-timeout) and refuses it again afterwards', async () => {
    const { repo, ended, service, nowRef } = setup();
    const { sessionId } = await service.issue(input);
    nowRef.t = START + 901_000;
    await expect(service.validate('t-1', sessionId)).rejects.toBeInstanceOf(SessionExpiredException);
    expect(ended.map((e) => e.reason)).toEqual(['idle-timeout']);
    expect((await repo.findById('t-1', sessionId))?.status).toBe('revoked');
    await expect(service.validate('t-1', sessionId)).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('refuses at the absolute limit even when used a second before (reason absolute-timeout)', async () => {
    const { ended, service, nowRef } = setup();
    const { sessionId } = await service.issue(input);
    for (let t = START + 600_000; t < START + 28_800_000; t += 600_000) {
      nowRef.t = t;
      await service.validate('t-1', sessionId);
    }
    nowRef.t = START + 28_800_000;
    await expect(service.validate('t-1', sessionId)).rejects.toBeInstanceOf(SessionExpiredException);
    expect(ended.at(-1)?.reason).toBe('absolute-timeout');
  });

  it('refuses a session that does not exist, belongs to another tenant, or is not active (used or revoked)', async () => {
    const { repo, service } = setup();
    const { sessionId } = await service.issue(input);
    await expect(service.validate('t-1', 'nope')).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(service.validate('t-2', sessionId)).rejects.toBeInstanceOf(SessionExpiredException);
    await repo.markUsed('t-1', sessionId);
    await expect(service.validate('t-1', sessionId)).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('is not changed by the local time zone: the 23:00 edge of a day', async () => {
    const edge = { t: Date.parse('2026-12-27T22:55:00.000Z') };
    const { service, nowRef } = setup(edge);
    const { sessionId } = await service.issue(input);
    nowRef.t = Date.parse('2026-12-27T23:05:00.000Z');
    await expect(service.validate('t-1', sessionId)).resolves.toBeDefined();
    nowRef.t = Date.parse('2026-12-27T23:20:01.000Z');
    await expect(service.validate('t-1', sessionId)).rejects.toBeInstanceOf(SessionExpiredException);
  });
});

describe('SessionService.touch and listActive', () => {
  it('touch sets the last seen time to now', async () => {
    const { repo, service, nowRef } = setup();
    const { sessionId } = await service.issue(input);
    nowRef.t = START + 120_000;
    await service.touch('t-1', sessionId);
    expect((await repo.findById('t-1', sessionId))?.last_seen_at).toBe('2026-12-27T10:02:00.000Z');
  });

  it('listActive lists the active sessions of the owner without refresh hashes', async () => {
    const { service } = setup();
    await service.issue(input);
    await service.issue(input);
    await service.issue({ ...input, ownerId: 'u-2' });
    const list = await service.listActive('t-1', 'u-1');
    expect(list).toHaveLength(2);
    expect(JSON.stringify(list)).not.toContain('refresh_hash');
  });
});
