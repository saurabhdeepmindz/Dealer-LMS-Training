/**
 * @file    plt01-010-sessions.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-12
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the four security tests of the story "Platform ends sessions on time, rotates refresh values and ends every
 * session in one shared way", run against the built classes: AccessTokenService, SessionService, RefreshRotation, SessionEnd,
 * SessionGuard, SessionCookieWriter, SessionCleanup and the session repository (in memory), with a small audit list and a
 * transaction that undoes a failed action.
 * Results go to docs/releases/R2/sprints/S03/test-results/security/.
 */
import { AsyncLocalStorage } from 'node:async_hooks';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PasswordHasher, SecureRandom, TokenFactory } from '@libs/common';
import { AccessTokenService, SessionEnd } from '@libs/core';
import type { SessionEndReason } from '@libs/core';
import { InMemorySessionRepository, RefreshReuseException, RefreshRotation, SessionExpiredException, SessionService } from '@libs/identity';
import { FailClosedRunner, SessionCookieWriter, SessionGuard } from '@libs/security';
import { SessionCleanup } from '../../apps/scheduler-job/src/services/session-cleanup.service.js';

void PasswordHasher;
const START = Date.parse('2026-12-27T10:00:00.000Z');
const limits = { idleSeconds: 900, absoluteSeconds: 28800 };
const KEY = Buffer.alloc(32, 9);

function world() {
  const clock = { t: START };
  const repo = new InMemorySessionRepository();
  const audit: Record<string, unknown>[] = [];
  let tail: Promise<unknown> = Promise.resolve();
  // One transaction at a time (the row lock); a run inside a run joins the open one, as TransactionHelper does.
  const open = new AsyncLocalStorage<boolean>();
  const tx = {
    run<T>(work: () => Promise<T>): Promise<T> {
      if (open.getStore()) return work();
      const next = tail.then(() => open.run(true, work));
      tail = next.catch(() => undefined);
      return next;
    },
  };
  const end = new SessionEnd(repo, { async record(e) { audit.push(e as Record<string, unknown>); } }, tx);
  const keys = { async getKey() { return KEY; } };
  const tokens = new TokenFactory(new SecureRandom(), keys);
  const access = new AccessTokenService(keys, () => clock.t, { accessTokenSeconds: 300 });
  const sessions = new SessionService(repo, tokens, access, end, () => clock.t, limits);
  const rotation = new RefreshRotation(repo, tokens, access, end, tx, () => clock.t, limits);
  const guard = new SessionGuard(access, sessions, { isPublic: (m, p) => m === 'POST' && p === '/sign-in' }, new FailClosedRunner({ emit() {} }, { timeoutMs: 500 }), 'customer-api');
  return { clock, repo, audit, end, access, sessions, rotation, guard };
}
const ctx = (request: Record<string, unknown>) => ({ switchToHttp: () => ({ getRequest: () => request }) }) as never;
const bearer = (token: string) => ({ method: 'GET', url: '/orders', headers: { authorization: `Bearer ${token}` } });
const signIn = { tenantId: 't-1', ownerId: 'u-1', audience: 'customer-api' };

describe('US-PLT01-010 security tests', () => {
  /**
   * @tc TC-PLT01-010-S01
   * @ac AC-US-PLT01-010-01
   * @owasp AC-SEC-PLT-41
   * Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated.
   */
  it('TC-PLT01-010-S01 an idle or old session is refused, sign-out ends it on the server, refresh values are rotated', async () => {
    const w = world();
    // Idle: refused after the idle limit, even though the access token itself is still valid.
    const a = await w.sessions.issue(signIn);
    w.clock.t = START + 200_000;
    await expect(w.guard.canActivate(ctx(bearer(a.accessToken)))).resolves.toBe(true);
    w.clock.t = START + 200_000 + 901_000;
    const idleToken = await w.access.issue({ userId: 'u-1', tenantId: 't-1', sessionId: a.sessionId, audience: 'customer-api' });
    await expect(w.guard.canActivate(ctx(bearer(idleToken)))).rejects.toBeInstanceOf(SessionExpiredException);
    expect((await w.repo.findById('t-1', a.sessionId))?.ended_reason).toBe('idle-timeout');

    // Old: refused at the absolute limit even when used all the time.
    w.clock.t = START;
    const b = await w.sessions.issue(signIn);
    for (let t = START + 600_000; t < START + 28_800_000; t += 600_000) { w.clock.t = t; await w.sessions.validate('t-1', b.sessionId); }
    w.clock.t = START + 28_800_000;
    const oldToken = await w.access.issue({ userId: 'u-1', tenantId: 't-1', sessionId: b.sessionId, audience: 'customer-api' });
    await expect(w.guard.canActivate(ctx(bearer(oldToken)))).rejects.toBeInstanceOf(SessionExpiredException);

    // Sign-out ends it on the server: the access token is still unexpired but the session is gone.
    w.clock.t = START;
    const c = await w.sessions.issue(signIn);
    await expect(w.guard.canActivate(ctx(bearer(c.accessToken)))).resolves.toBe(true);
    await w.end.end({ tenantId: 't-1', familyId: c.familyId }, 'sign-out', 'u-1');
    await expect(w.guard.canActivate(ctx(bearer(c.accessToken)))).rejects.toBeInstanceOf(SessionExpiredException);

    // Refresh values are rotated: the old value stops working and the new pair works.
    const d = await w.sessions.issue(signIn);
    const next = await w.rotation.rotate('t-1', d.refreshValue, 'customer-api');
    expect(next.refreshValue).not.toBe(d.refreshValue);
    await expect(w.guard.canActivate(ctx(bearer(next.accessToken)))).resolves.toBe(true);

    // A request without a token, or with a forged one, is refused; a public route needs none.
    await expect(w.guard.canActivate(ctx({ method: 'GET', url: '/orders', headers: {} }))).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(w.guard.canActivate(ctx(bearer(`${next.accessToken}x`)))).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(w.guard.canActivate(ctx({ method: 'POST', url: '/sign-in', headers: {} }))).resolves.toBe(true);

    // The scheduled job ends idle sessions that nobody asked about.
    w.clock.t = START + 3_600_000;
    const job = new SessionCleanup(w.repo, { listTenantIds: async () => ['t-1'] }, w.end, { forTenant: async (_t, work) => work() }, () => w.clock.t, limits, { batchSize: 50 });
    const report = await job.run();
    expect(report.failed).toBe(0);
    expect(await w.repo.listActive('t-1', 'u-1')).toEqual([]);
  });

  /**
   * @tc TC-PLT01-010-S02
   * @ac AC-US-PLT01-010-02
   * @owasp AC-SEC-PLT-43
   * Given a cookie that holds a session value, when it is set, then it is not readable by page scripts, is sent only over secure transport and is not sent on cross-site requests; and given a sign-in, when it succeeds, then a new session value is issued and the old one is no longer valid.
   */
  it('TC-PLT01-010-S02 the cookie is http-only, secure and same-site, and a new sign-in replaces the old session value', async () => {
    const headers: Record<string, unknown> = {};
    const res = { getHeader: (n: string) => headers[n.toLowerCase()], setHeader: (n: string, v: unknown) => { headers[n.toLowerCase()] = v; } };
    new SessionCookieWriter({ secure: true, httpOnly: true, sameSite: 'strict' }).write(res, 'value-1', 900);
    const cookie = (headers['set-cookie'] as string[])[0]!;
    expect(cookie).toContain('HttpOnly');
    expect(cookie).toContain('Secure');
    expect(cookie).toMatch(/SameSite=(Strict|Lax)/);
    expect(() => new SessionCookieWriter({ secure: true, httpOnly: false, sameSite: 'strict' })).toThrow();
    expect(() => new SessionCookieWriter({ secure: true, httpOnly: true, sameSite: 'none' })).toThrow();
    expect(() => new SessionCookieWriter({ secure: false, httpOnly: true, sameSite: 'strict' })).toThrow();

    const w = world();
    const first = await w.sessions.issue(signIn);
    const second = await w.sessions.issue({ ...signIn, replacesFamilyId: first.familyId });
    expect(second.sessionId).not.toBe(first.sessionId);
    expect(second.refreshValue).not.toBe(first.refreshValue);
    await expect(w.guard.canActivate(ctx(bearer(first.accessToken)))).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(w.rotation.rotate('t-1', first.refreshValue, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(w.guard.canActivate(ctx(bearer(second.accessToken)))).resolves.toBe(true);
  });

  /**
   * @tc TC-PLT01-010-S03
   * @ac AC-US-PLT01-010-03
   * @owasp AC-SEC-PLT-46
   * Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse.
   */
  it('TC-PLT01-010-S03 two requests with the same refresh value: one wins, one new session, the other is a reuse', async () => {
    const w = world();
    const first = await w.sessions.issue(signIn);
    const results = await Promise.allSettled([
      w.rotation.rotate('t-1', first.refreshValue, 'customer-api'),
      w.rotation.rotate('t-1', first.refreshValue, 'customer-api'),
    ]);
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    const lost = results.find((r) => r.status === 'rejected') as PromiseRejectedResult;
    expect(lost.reason).toBeInstanceOf(RefreshReuseException);
    expect(lost.reason.toBody('r').message).toBe(new SessionExpiredException().toBody('r').message);
    expect([...w.repo.rows.values()]).toHaveLength(2);
    expect(w.audit).toHaveLength(1);
    expect(w.audit[0]).toMatchObject({ kind: 'session-end' });
    expect(String(w.audit[0]!.what)).toContain('reuse');
    expect(await w.repo.listActive('t-1', 'u-1')).toEqual([]);
  });

  /**
   * @tc TC-PLT01-010-S04
   * @ac AC-US-PLT01-010-04
   * @owasp AC-SEC-PLT-47
   * Given a session that ends for any reason (sign-out, idle or absolute time-out, reuse, account lock, role removal, administrator action), when it ends, then it is revoked, removed from the user's list of active sessions and an audit entry is written, all by one shared function.
   */
  it('TC-PLT01-010-S04 every reason ends the session through SessionEnd: revoked, off the list, audited, and no other code revokes', async () => {
    const reasons: SessionEndReason[] = ['sign-out', 'idle-timeout', 'absolute-timeout', 'reuse', 'account-lock', 'role-removed', 'administrator'];
    for (const reason of reasons) {
      const w = world();
      const s = await w.sessions.issue(signIn);
      const out = await w.end.end({ tenantId: 't-1', ownerId: 'u-1' }, reason, 'admin-1');
      expect(out.revoked).toBe(1);
      expect((await w.repo.findById('t-1', s.sessionId))?.status).toBe('revoked');
      expect((await w.repo.findById('t-1', s.sessionId))?.ended_reason).toBe(reason);
      expect(await w.sessions.listActive('t-1', 'u-1')).toEqual([]);
      expect(w.audit).toHaveLength(1);
      expect(String(w.audit[0]!.what)).toContain(reason);
    }

    // The end and its audit entry stand or fall together.
    const w = world();
    const failing = new SessionEnd(w.repo, { async record() { throw new Error('audit down'); } }, { async run(work) { const snap = new Map(w.repo.rows); try { return await work(); } catch (e) { w.repo.rows.clear(); for (const [k, v] of snap) w.repo.rows.set(k, v); throw e; } } });
    const s = await w.sessions.issue(signIn);
    await expect(failing.end({ tenantId: 't-1', familyId: s.familyId }, 'sign-out')).rejects.toThrow();
    expect((await w.repo.findById('t-1', s.sessionId))?.status).toBe('active');

    // The same check by hand: only SessionEnd and the repository code call revokeFamily.
    const BACKEND = join(import.meta.dirname, '..', '..');
    const allowed = ['libs/core/src/services/session-end.service.ts'];
    const found: string[] = [];
    const walk = function* (dir: string): Generator<string> { for (const n of readdirSync(dir)) { const f = join(dir, n); if (statSync(f).isDirectory()) yield* walk(f); else yield f; } };
    for (const dir of ['apps', 'libs']) {
      for (const file of walk(join(BACKEND, dir))) {
        const rel = relative(BACKEND, file).split(sep).join('/');
        if (!/\.ts$/.test(rel) || /\.spec\.ts$/.test(rel) || rel.includes('/repositories/session/') || allowed.includes(rel)) continue;
        const text = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
        if (/\.revokeFamily\s*\(/.test(text)) found.push(rel);
      }
    }
    expect(found).toEqual([]);
  });
});
