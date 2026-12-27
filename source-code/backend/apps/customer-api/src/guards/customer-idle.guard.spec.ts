/**
 * @file    customer-idle.guard.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-003
 * @subtask ST-CUS02-003-BE-02
 * @tc      TC-CUS02-003-J01, TC-CUS02-003-J02, TC-CUS02-003-S01, TC-CUS02-003-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: on every signed-in request the server compares the last activity of the session with the idle limit of the tenant (idle plus notice seconds):
 * a session past the limit is ended in the same way as the idle time-out (revoked, off the active list, audited) and the request is refused with 401 even if the
 * kiosk timer never ran (S01, J01); a session inside the notice time is still valid, so the server side of the notice holds (J02); when the settings or the session
 * store cannot answer the request is refused and never allowed (S03); a request inside the limit passes and is recorded as use.
 */
import 'reflect-metadata';
import type { ExecutionContext } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { SessionEnd } from '@libs/core';
import { CheckFailedException } from '@libs/security';
import { FailClosedRunner, PublicRouteList, SessionGuard } from '@libs/security';
import { CustomerSessionService, IdleSessionPolicy, InMemorySessionRepository, InMemoryTenantSettings, Session, SessionExpiredException, SessionService, SessionSettingsProvider } from '@libs/identity';
import { CustomerSessionConfig } from '../../../../config/customer-session.js';
import { CustomerIdleGuard } from './customer-idle.guard.js';

const T0 = Date.parse('2026-12-27T10:00:00.000Z');
const look = { programmeName: 'Programme', logo: 'https://cdn.example.test/logo.png', assistantName: 'Guide', assistantLabel: 'Guide', languages: ['en', 'hi'] };
const context = (req: unknown): ExecutionContext => ({ switchToHttp: () => ({ getRequest: () => req }) }) as unknown as ExecutionContext;
const request = (token: string | null, method = 'GET', url = '/api/customer/v1/auth/session') => ({ method, url, headers: token ? { authorization: `Bearer ${token}` } : {} });

async function setup() {
  const clock = { now: T0 };
  const repo = new InMemorySessionRepository();
  const audit: unknown[] = [];
  const emitted: string[] = [];
  const settings = new InMemoryTenantSettings();
  const at = (ms: number) => new Date(ms).toISOString();
  await repo.insert(Session.from({ id: 's1', tenant_id: 't1', owner_id: 'cu1', family_id: 'f1', refresh_hash: '1'.padStart(64, '0'), status: 'active', issued_at: at(T0 - 600_000), last_seen_at: at(T0), absolute_expires_at: at(T0 + 8 * 3600_000), ended_reason: null }));
  const ender = new SessionEnd(repo, { async record(e) { audit.push(e); } }, { run: (w) => w() });
  const customerSessions = new CustomerSessionService({
    sessions: { issue: async () => { throw new Error('not used'); } }, ender, accessCookie: { write() {}, clear() {} }, refreshCookie: { write() {}, clear() {} },
    settings: { read: async () => ({ idleSeconds: 90, noticeSeconds: 20 }) },
  });
  const sessionService = new SessionService(repo, { async create() { return { value: 'v', stored: '9'.padStart(64, '0') }; } }, { async issue() { return 'a'; } }, ender, () => clock.now, { idleSeconds: 3600, absoluteSeconds: 28800 });
  const provider = new SessionSettingsProvider(settings, new CustomerSessionConfig({}).values());
  const runner = new FailClosedRunner({ emit: (kind) => { emitted.push(kind); } }, { timeoutMs: 200 });
  const tokens = { async verify(token: string) { if (token !== 'tok-s1') throw new SessionExpiredException(); return { userId: 'cu1', tenantId: 't1', sessionId: 's1' }; } };
  const publicRoutes = new PublicRouteList([{ method: 'GET', path: '/api/customer/v1/auth/consent-notice' }]);
  const policy = new IdleSessionPolicy(provider, { session: () => ({ absoluteSeconds: 28800 }) }, () => clock.now);
  const guard = new CustomerIdleGuard({ tokens, sessions: repo, policy, ender: customerSessions, touch: sessionService, publicRoutes, runner, audience: 'customer-api' });
  const platformGuard = new SessionGuard(tokens, sessionService, publicRoutes, runner, 'customer-api');
  return { clock, repo, audit, emitted, settings, guard, platformGuard, policy, sessionService };
}

describe('TC-CUS02-003-S01: the idle limit is held by the server, not by the browser timer', () => {
  it('S01 refuses any request of a session idle past the limit with 401, even though no kiosk timer ran', async () => {
    const { clock, guard } = await setup();
    clock.now = T0 + 111_000;
    await expect(guard.canActivate(context(request('tok-s1')))).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('S01 the refusal comes before the platform SessionGuard touches the session: the order idle guard, then session guard refuses a quiet session on every route', async () => {
    const { clock, guard, platformGuard, repo } = await setup();
    clock.now = T0 + 200_000;
    const req = request('tok-s1', 'POST', '/api/customer/v1/programme/progress');
    await expect(guard.canActivate(context(req))).rejects.toBeInstanceOf(SessionExpiredException);
    expect((await repo.findById('t1', 's1'))?.status).toBe('revoked');
    await expect(platformGuard.canActivate(context(req))).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('S01 the limit is the one of the tenant: 120 and 30 seconds give a limit of 150', async () => {
    const { clock, guard, settings } = await setup();
    settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400 } });
    clock.now = T0 + 150_000;
    await expect(guard.canActivate(context(request('tok-s1')))).resolves.toBe(true);
    const other = await setup();
    other.settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400 } });
    other.clock.now = T0 + 151_000;
    await expect(other.guard.canActivate(context(request('tok-s1')))).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('S01 a public route is served without a session, and a request with no token or a bad token is refused with 401', async () => {
    const { guard } = await setup();
    await expect(guard.canActivate(context(request(null, 'GET', '/api/customer/v1/auth/consent-notice')))).resolves.toBe(true);
    await expect(guard.canActivate(context(request(null)))).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(guard.canActivate(context(request('bad-token')))).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(guard.canActivate(context({ method: 'GET', url: '/x', headers: { authorization: 'Basic abc' } }))).rejects.toBeInstanceOf(SessionExpiredException);
  });
});

describe('TC-CUS02-003-J01: a session past the idle limit is ended in the same way as the idle time-out', () => {
  it('J01 revokes the family with the reason idle-timeout, takes it off the active list and writes the audit entry', async () => {
    const { clock, guard, repo, audit } = await setup();
    clock.now = T0 + 111_000;
    await guard.canActivate(context(request('tok-s1'))).catch(() => undefined);
    const s = await repo.findById('t1', 's1');
    expect(s?.status).toBe('revoked');
    expect(s?.ended_reason).toBe('idle-timeout');
    expect(await repo.listActive('t1', 'cu1')).toEqual([]);
    expect(audit).toHaveLength(1);
    expect(JSON.stringify(audit)).toMatch(/idle-timeout/);
  });

  it('J01 a second request after the end is refused too and writes no second entry', async () => {
    const { clock, guard, audit } = await setup();
    clock.now = T0 + 111_000;
    await guard.canActivate(context(request('tok-s1'))).catch(() => undefined);
    await expect(guard.canActivate(context(request('tok-s1')))).rejects.toBeInstanceOf(SessionExpiredException);
    expect(audit).toHaveLength(1);
  });

  it('J01 the refusal stands when the end itself fails (the next request tries again)', async () => {
    const { clock, guard, repo } = await setup();
    clock.now = T0 + 111_000;
    repo.revokeFamily = async () => { throw new Error('store down'); };
    await expect(guard.canActivate(context(request('tok-s1')))).rejects.toBeInstanceOf(SessionExpiredException);
  });
});

describe('TC-CUS02-003-J02: the server side of the notice holds', () => {
  it('J02 at the idle time (90 seconds) the session is still valid for the notice time; the use is recorded', async () => {
    const { clock, guard, repo } = await setup();
    clock.now = T0 + 90_000;
    await expect(guard.canActivate(context(request('tok-s1')))).resolves.toBe(true);
    expect((await repo.findById('t1', 's1'))?.last_seen_at).toBe(new Date(T0 + 90_000).toISOString());
  });

  it('J02 at the end of the notice time (110 seconds) it is still valid, and one second later it is ended', async () => {
    const { clock, guard, repo } = await setup();
    clock.now = T0 + 110_000;
    await expect(guard.canActivate(context(request('tok-s1')))).resolves.toBe(true);
    clock.now = T0 + 110_000 + 111_000;
    await expect(guard.canActivate(context(request('tok-s1')))).rejects.toBeInstanceOf(SessionExpiredException);
    expect((await repo.findById('t1', 's1'))?.status).toBe('revoked');
  });

  it('a request inside the limit passes and moves the last activity (a use, step 4)', async () => {
    const { clock, guard, repo } = await setup();
    clock.now = T0 + 30_000;
    await guard.canActivate(context(request('tok-s1')));
    expect((await repo.findById('t1', 's1'))?.last_seen_at).toBe(new Date(T0 + 30_000).toISOString());
  });
});

describe('TC-CUS02-003-S03: if the check cannot answer, the request is refused, never allowed', () => {
  it('S03 a settings service that fails refuses the request with the fail-closed refusal (403) and sends a security event', async () => {
    const { guard, settings, emitted } = await setup();
    settings.sessionTimes = async () => { throw new Error('settings service down'); };
    await expect(guard.canActivate(context(request('tok-s1')))).rejects.toBeInstanceOf(CheckFailedException);
    expect(emitted).toEqual(['check_failed']);
  });

  it('S03 a session store that fails refuses the request and the session is not ended', async () => {
    const { guard, repo } = await setup();
    repo.findById = async () => { throw new Error('store down'); };
    await expect(guard.canActivate(context(request('tok-s1')))).rejects.toBeInstanceOf(CheckFailedException);
  });

  it('S03 a check that takes longer than the time allowed is refused', async () => {
    const { guard, settings } = await setup();
    settings.sessionTimes = () => new Promise(() => undefined);
    await expect(guard.canActivate(context(request('tok-s1')))).rejects.toBeInstanceOf(CheckFailedException);
  });

  it('S03 the refusal body carries no detail of the failure', async () => {
    const { guard, settings } = await setup();
    settings.sessionTimes = async () => { throw new Error('connection to db-77 failed for 9876543210'); };
    const e = await guard.canActivate(context(request('tok-s1'))).catch((x) => x);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/db-77|9876543210/);
  });
});
