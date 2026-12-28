/**
 * @file    session.guard.spec.ts
 * @module  Security
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-08
 * @tc      TC-PLT01-010-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every route that is not on the public list needs a good access token AND a live session; an idle,
 * old, ended or unknown session is refused with 401; a failing check refuses (never allows).
 */
import { describe, expect, it } from 'vitest';
import { SessionExpiredException } from '@libs/identity';
import { CheckFailedException } from '../errors/check-failed.exception.js';
import { FailClosedRunner } from '../services/fail-closed-runner.service.js';
import { SessionGuard } from './session.guard.js';

const claims = { userId: 'u-1', tenantId: 't-1', sessionId: 's-1', audience: 'customer-api', issuedAt: 1, expiresAt: 2 };
function ctx(request: Record<string, unknown>) {
  return { switchToHttp: () => ({ getRequest: () => request }) } as never;
}
function build(over: { verify?: (t: string, a: string) => Promise<unknown>; validate?: (t: string, s: string) => Promise<unknown>; publicRoutes?: string[] } = {}) {
  const seen: string[] = [];
  const events: Array<[string, unknown]> = [];
  const guard = new SessionGuard(
    { verify: over.verify ?? (async (t: string) => { seen.push(`verify:${t}`); return claims; }) } as never,
    { validate: over.validate ?? (async (tenant: string, sid: string) => { seen.push(`validate:${tenant}:${sid}`); return {}; }) } as never,
    { isPublic: (method: string, path: string) => (over.publicRoutes ?? []).includes(`${method} ${path}`) },
    new FailClosedRunner({ emit() {} }, { timeoutMs: 200 }),
    'customer-api',
    { emit: (kind, detail) => void events.push([kind, detail]) },
  );
  return { guard, seen, events };
}
const req = (extra: Record<string, unknown> = {}) => ({ method: 'GET', url: '/orders?x=1', headers: { authorization: 'Bearer tok-1' }, ...extra });

describe('SessionGuard.canActivate', () => {
  it('lets a request through with a good token and a live session, and records the session on the request', async () => {
    const { guard, seen } = build();
    const request = req();
    await expect(guard.canActivate(ctx(request))).resolves.toBe(true);
    expect(seen).toEqual(['verify:tok-1', 'validate:t-1:s-1']);
    expect((request as Record<string, unknown>).session).toEqual({ sessionId: 's-1', ownerId: 'u-1', tenantId: 't-1' });
  });

  it('lets a public route through without any token', async () => {
    const { guard, seen } = build({ publicRoutes: ['POST /sign-in'] });
    await expect(guard.canActivate(ctx({ method: 'POST', url: '/sign-in', headers: {} }))).resolves.toBe(true);
    expect(seen).toEqual([]);
  });

  it('refuses 401 when there is no token, or the header is not a Bearer token', async () => {
    const { guard } = build();
    for (const headers of [{}, { authorization: '' }, { authorization: 'Basic abc' }, { authorization: 'Bearer ' }, { authorization: ['Bearer a', 'Bearer b'] }]) {
      await expect(guard.canActivate(ctx(req({ headers })))).rejects.toBeInstanceOf(SessionExpiredException);
    }
  });

  it('writes a security-log line for every refused sign-in, with the tenant only when the token was good', async () => {
    const none = build();
    await expect(none.guard.canActivate(ctx(req({ headers: {} })))).rejects.toBeInstanceOf(SessionExpiredException);
    expect(none.events).toEqual([['access_unauthenticated', { route: 'GET /orders' }]]);
    const bad = build({ verify: async () => { throw new SessionExpiredException(); } });
    await expect(bad.guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(SessionExpiredException);
    expect(bad.events).toEqual([['access_unauthenticated', { route: 'GET /orders' }]]);
    const ended = build({ validate: async () => { throw new SessionExpiredException(); } });
    await expect(ended.guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(SessionExpiredException);
    expect(ended.events).toEqual([['access_unauthenticated', { route: 'GET /orders', tenant: 't-1' }]]);
    expect(JSON.stringify([none.events, bad.events, ended.events])).not.toContain('tok-1');
    const ok = build();
    await ok.guard.canActivate(ctx(req()));
    expect(ok.events).toEqual([]);
  });

  it('refuses 401 when the token is not good (bad signature, other audience, ended)', async () => {
    const { guard } = build({ verify: async () => { throw new SessionExpiredException(); } });
    await expect(guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('refuses 401 when the session is idle, too old, ended or unknown (late call after the end)', async () => {
    const { guard } = build({ validate: async () => { throw new SessionExpiredException(); } });
    await expect(guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('fails closed when a check breaks (database down): refused, never allowed, and the error is not shown', async () => {
    const { guard } = build({ validate: async () => { throw new Error('database down: password=hunter2'); } });
    const err = await guard.canActivate(ctx(req())).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(CheckFailedException);
    expect(JSON.stringify((err as CheckFailedException).toBody('r'))).not.toContain('hunter2');
  });

  it('fails closed when a check takes too long', async () => {
    const { guard } = build({ validate: () => new Promise(() => {}) });
    await expect(guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(CheckFailedException);
  });

  it('does not treat a query string or a trailing path trick as a public route', async () => {
    const { guard } = build({ publicRoutes: ['GET /health'] });
    await expect(guard.canActivate(ctx({ method: 'GET', url: '/health?x=1', headers: {} }))).resolves.toBe(true);
    await expect(guard.canActivate(ctx({ method: 'GET', url: '/health/../orders', headers: {} }))).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(guard.canActivate(ctx({ method: 'GET', url: '/orders?next=/health', headers: {} }))).rejects.toBeInstanceOf(SessionExpiredException);
  });
});
