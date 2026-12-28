/**
 * @file    route.guard.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-01
 * @tc      TC-PLT01-001-S01, TC-PLT01-001-S03, TC-PLT01-001-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every route that is not on the written public list needs a verified caller with the permission named on the route;
 * a caller without it is refused with the standard error and a refusal entry; rights are read on every request; a check that
 * breaks refuses.
 */
import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { SessionExpiredException } from '@libs/identity';
import { AccessDeniedException } from '../errors/access-denied.exception.js';
import { CheckFailedException } from '../errors/check-failed.exception.js';
import { RequirePermission } from '../decorators/require-permission.decorator.js';
import { FailClosedRunner } from '../services/fail-closed-runner.service.js';
import { PermissionResolver } from '../services/permission-resolver.service.js';
import { PublicRouteList } from '../services/public-route-list.service.js';
import { RouteGuard } from './route.guard.js';

class Orders {
  @RequirePermission('order.read')
  list(): void {}
  @RequirePermission('order.close')
  close(): void {}
  unmarked(): void {}
}
const claims = { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1', sessionId: 's-1', audience: 'customer-api', issuedAt: 1, expiresAt: 2 };

function build(over: { rights?: string[]; claims?: Record<string, unknown>; readFails?: boolean; verifyFails?: boolean; hang?: boolean; publicRoutes?: { method: string; path: string }[] } = {}) {
  const state = { rights: over.rights ?? ['order.read'], reads: 0 };
  const refusals: Record<string, unknown>[] = [];
  const emitted: string[] = [];
  const events: Array<[string, unknown]> = [];
  const guard = new RouteGuard(
    { async verify() { if (over.verifyFails) throw new SessionExpiredException(); return (over.claims ?? claims) as never; } },
    new PermissionResolver({ async read() { state.reads += 1; if (over.readFails) throw new Error('db down'); if (over.hang) await new Promise(() => {}); return state.rights; } }),
    new PublicRouteList(over.publicRoutes ?? []),
    { async recordRefusal(e) { refusals.push(e as never); } },
    new FailClosedRunner({ emit: (k) => { emitted.push(k); } }, { timeoutMs: 150 }),
    'customer-api',
    { emit: (kind, detail) => void events.push([kind, detail]) },
  );
  return { guard, state, refusals, emitted, events };
}
const ctx = (handler: () => void, request: Record<string, unknown>) =>
  ({ getHandler: () => handler, getClass: () => Orders, switchToHttp: () => ({ getRequest: () => request }) }) as never;
const req = (extra: Record<string, unknown> = {}) => ({ method: 'GET', url: '/orders?x=1', headers: { authorization: 'Bearer tok' }, ...extra });

describe('RouteGuard.canActivate', () => {
  it('lets a caller with the permission through and puts the verified caller on the request', async () => {
    const { guard } = build();
    const request = req();
    await expect(guard.canActivate(ctx(Orders.prototype.list, request))).resolves.toBe(true);
    expect(request).toMatchObject({ caller: { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' } });
  });

  it('refuses a caller without the permission: AccessDeniedException and a refusal entry with who, what and where', async () => {
    const { guard, refusals } = build();
    await expect(guard.canActivate(ctx(Orders.prototype.close, req({ method: 'POST', url: '/orders/9/close' })))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]).toMatchObject({ actorId: 'u-1', tenantId: 't-1' });
    expect(String(refusals[0]!.what)).toContain('POST /orders/9/close');
    expect(String(refusals[0]!.what)).toContain('order.close');
  });

  it('the refusal answer does not say which right is missing', async () => {
    const { guard } = build();
    const err = await guard.canActivate(ctx(Orders.prototype.close, req())).catch((e: AccessDeniedException) => e);
    expect(JSON.stringify((err as AccessDeniedException).toBody('r'))).not.toContain('order.close');
  });

  it('is closed by default: a route with no permission written on it and not on the public list is refused', async () => {
    const { guard, refusals } = build();
    await expect(guard.canActivate(ctx(Orders.prototype.unmarked, req()))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(refusals).toHaveLength(1);
  });

  it('lets a route on the written public list through without a token and without a caller', async () => {
    const { guard, state } = build({ verifyFails: true, publicRoutes: [{ method: 'GET', path: '/health' }] });
    const request = { method: 'GET', url: '/health?probe=1', headers: {} };
    await expect(guard.canActivate(ctx(Orders.prototype.unmarked, request))).resolves.toBe(true);
    expect(state.reads).toBe(0);
    expect(request).not.toHaveProperty('caller');
  });

  it('reads the rights on every request: a change applies on the very next request', async () => {
    const { guard, state } = build({ rights: ['order.read'] });
    await expect(guard.canActivate(ctx(Orders.prototype.close, req()))).rejects.toBeInstanceOf(AccessDeniedException);
    state.rights = ['order.read', 'order.close'];
    await expect(guard.canActivate(ctx(Orders.prototype.close, req()))).resolves.toBe(true);
    state.rights = [];
    await expect(guard.canActivate(ctx(Orders.prototype.list, req()))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(state.reads).toBe(3);
  });

  it('refuses 401 with no token, a bad header, or a token that does not verify', async () => {
    const a = build();
    for (const headers of [{}, { authorization: 'Basic x' }, { authorization: 'Bearer ' }]) {
      await expect(a.guard.canActivate(ctx(Orders.prototype.list, req({ headers })))).rejects.toBeInstanceOf(SessionExpiredException);
    }
    const b = build({ verifyFails: true });
    await expect(b.guard.canActivate(ctx(Orders.prototype.list, req()))).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('writes a security-log line for a caller with no sign-in: the route without its query, never the token', async () => {
    for (const over of [{ headers: {} }, { headers: { authorization: 'Bearer forged-tok' } }]) {
      const w = build({ verifyFails: true });
      await expect(w.guard.canActivate(ctx(Orders.prototype.list, req(over)))).rejects.toBeInstanceOf(SessionExpiredException);
      expect(w.events).toEqual([['access_unauthenticated', { route: 'GET /orders' }]]);
      expect(JSON.stringify(w.events)).not.toContain('forged-tok');
      expect(w.refusals).toEqual([]);
    }
    const ok = build();
    await ok.guard.canActivate(ctx(Orders.prototype.list, req()));
    expect(ok.events).toEqual([]);
  });

  it('refuses when the token claims have no tenant or no unit', async () => {
    for (const bad of [{ tenantId: '' }, { unitId: undefined }, { unitId: '' }, { userId: '' }]) {
      const { guard, refusals } = build({ claims: { ...claims, ...bad } });
      await expect(guard.canActivate(ctx(Orders.prototype.list, req()))).rejects.toBeInstanceOf(AccessDeniedException);
      expect(refusals).toHaveLength(1);
    }
  });

  it('never reads the tenant, unit or user from the body, query, params or headers', async () => {
    const { guard } = build();
    const request = req({ body: { tenantId: 't-evil' }, query: { tenantId: 't-evil' }, params: { tenantId: 't-evil' }, headers: { authorization: 'Bearer tok', 'x-tenant-id': 't-evil' } });
    await guard.canActivate(ctx(Orders.prototype.list, request));
    expect((request as unknown as { caller: { tenantId: string } }).caller.tenantId).toBe('t-1');
  });

  it('fails closed when the rights cannot be read or take too long: refused, never allowed, the failure line is emitted', async () => {
    const a = build({ readFails: true });
    await expect(a.guard.canActivate(ctx(Orders.prototype.list, req()))).rejects.toBeInstanceOf(CheckFailedException);
    expect(a.emitted).toEqual(['check_failed']);
    const b = build({ hang: true });
    await expect(b.guard.canActivate(ctx(Orders.prototype.list, req()))).rejects.toBeInstanceOf(CheckFailedException);
    expect(b.emitted).toEqual(['check_timeout']);
  });

  it('still refuses when the refusal entry cannot be written (the error of the audit is raised, access is never given)', async () => {
    const guard = new RouteGuard(
      { async verify() { return claims as never; } }, new PermissionResolver({ async read() { return []; } }), new PublicRouteList([]),
      { async recordRefusal() { throw new Error('audit down'); } }, new FailClosedRunner({ emit() {} }, { timeoutMs: 150 }), 'customer-api',
    );
    await expect(guard.canActivate(ctx(Orders.prototype.list, req()))).rejects.toThrow();
  });
});

describe('RouteGuard.readCaller', () => {
  it('gives the caller from a good token', async () => {
    const { guard } = build();
    expect(await guard.readCaller(req())).toEqual({ userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' });
  });

  it('refuses with 401 when the token is missing or bad', async () => {
    await expect(build().guard.readCaller(req({ headers: {} }))).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(build({ verifyFails: true }).guard.readCaller(req())).rejects.toBeInstanceOf(SessionExpiredException);
  });
});
