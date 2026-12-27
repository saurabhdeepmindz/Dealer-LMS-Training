/**
 * @file    plt01-001-access-and-tenancy.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-18
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the five security tests of the story "Platform refuses callers without the right, and keeps every tenant's
 * records apart", run against the built classes: RouteGuard, PermissionResolver, PublicRouteList, TenantContext and its
 * interceptor, BaseModel, TenantPolicyBuilder, HolderPolicy, PermissionChangeRecorder, RbacMatrix and TenancyProbe, with the audit
 * writer over an in-memory log. Results go to docs/releases/R2/sprints/S03/test-results/security/.
 */
import 'reflect-metadata';
import { lastValueFrom, of } from 'rxjs';
import { describe, expect, it } from 'vitest';
import type { CallHandler } from '@nestjs/common';
import { AuditChainHasher, AuditChainVerifier, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { LogMasker } from '@libs/common';
import { IllegalTransitionException, StatusTransitionPolicy, defineTransitionTable } from '@libs/core';
import { BaseModel, RlsSession, TenantContext, TenantPolicyBuilder } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import {
  AccessDeniedException, FailClosedRunner, HolderPolicy, InMemoryRolePermissionReader, PermissionChangeRecorder, PermissionResolver, PublicRouteList, RequirePermission,
  RouteGuard, TenantContextInterceptor,
} from '@libs/security';
import { PublicRoutes } from '../../config/public-routes.js';
import { RbacMatrix } from '../rbac/rbac-matrix.js';
import { TenancyProbe } from '../tenancy/tenancy-probe.js';
import type { ProbeResource } from '../tenancy/tenancy-probe.js';

const keys = { async getKey() { return Buffer.alloc(32, 2); } };
function world(publicRoutes: { method: string; path: string }[] = []) {
  const repo = new InMemoryAuditEntryRepository();
  const hasher = new AuditChainHasher(keys);
  const clock = { t: Date.parse('2026-12-27T10:00:00.000Z') };
  let n = 0;
  const audit = new AuditWriter(new AuditContextBuilder(), hasher, repo, new LogMasker(), () => (clock.t += 1000), () => `e-${(n += 1)}`);
  const reader = new InMemoryRolePermissionReader();
  const emitted: string[] = [];
  const claimsOf = new Map<string, { userId: string; tenantId: string; unitId?: string }>();
  const guard = new RouteGuard(
    { async verify(token: string) { const c = claimsOf.get(token); if (!c) throw new SessionExpiredException(); return c; } },
    new PermissionResolver(reader), new PublicRouteList(publicRoutes), audit, new FailClosedRunner({ emit: (k) => { emitted.push(k); } }, { timeoutMs: 200 }), 'customer-api',
  );
  return { repo, audit, reader, guard, claimsOf, emitted, verifier: new AuditChainVerifier(repo, hasher) };
}

class Orders {
  @RequirePermission('order.read') list(): void {}
  @RequirePermission('order.create') create(): void {}
  @RequirePermission('order.close') close(): void {}
}
const ctxOf = (handler: () => void, request: Record<string, unknown>) =>
  ({ getHandler: () => handler, getClass: () => Orders, switchToHttp: () => ({ getRequest: () => request }) }) as never;
const call = (token: string, method = 'GET', url = '/orders') => ({ method, url, headers: { authorization: `Bearer ${token}` } });

describe('US-PLT01-001 security tests', () => {
  /**
   * @tc TC-PLT01-001-S01
   * @ac AC-US-PLT01-001-01
   * @owasp AC-SEC-PLT-01
   * Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list.
   */
  it('TC-PLT01-001-S01 a caller without the permission is refused with the standard error and a log entry; nothing is open unless on the public list', async () => {
    const w = world([{ method: 'GET', path: '/health' }]);
    w.claimsOf.set('tok-1', { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' });
    w.reader.seed('t-1', 'u-1', ['order.read']);

    const refused = await w.guard.canActivate(ctxOf(Orders.prototype.close, call('tok-1', 'POST', '/orders/1/close'))).catch((e: unknown) => e);
    expect(refused).toBeInstanceOf(AccessDeniedException);
    expect((refused as AccessDeniedException).toBody('req-12345678')).toEqual({ code: 'ACCESS_DENIED', message: 'You do not have access to this.', requestId: 'req-12345678', fields: [] });
    expect(w.repo.rows).toHaveLength(1);
    expect(w.repo.rows[0]).toMatchObject({ kind: 'refusal', result: 'refused', actor_id: 'u-1', tenant_id: 't-1' });

    // No token: 401. A route with no permission written on it: refused (closed by default).
    await expect(w.guard.canActivate(ctxOf(Orders.prototype.list, { method: 'GET', url: '/orders', headers: {} }))).rejects.toBeInstanceOf(SessionExpiredException);
    const unmarked = () => {};
    await expect(w.guard.canActivate(ctxOf(unmarked, call('tok-1', 'GET', '/secret')))).rejects.toBeInstanceOf(AccessDeniedException);

    // Only the written public list opens a route; the foundation adds no line to the list in config (the only lines are the five public customer routes of EPIC-CUS-01).
    expect(PublicRoutes.filter((r) => !r.path.startsWith('/api/customer/v1/auth/'))).toEqual([]);
    expect(Object.isFrozen(PublicRoutes)).toBe(true);
    await expect(w.guard.canActivate(ctxOf(unmarked, { method: 'GET', url: '/health', headers: {} }))).resolves.toBe(true);
    await expect(w.guard.canActivate(ctxOf(unmarked, { method: 'GET', url: '/health/../orders', headers: {} }))).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(w.guard.canActivate(ctxOf(unmarked, { method: 'POST', url: '/health', headers: {} }))).rejects.toBeInstanceOf(SessionExpiredException);

    // A failing check never allows.
    const broken = world();
    broken.claimsOf.set('tok-1', { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' });
    broken.reader.read = async () => { throw new Error('db down'); };
    await expect(broken.guard.canActivate(ctxOf(Orders.prototype.list, call('tok-1')))).rejects.toThrow();
    expect(broken.emitted).toEqual(['check_failed']);
  });

  /**
   * @tc TC-PLT01-001-S02
   * @ac AC-US-PLT01-001-02
   * @owasp AC-SEC-PLT-02
   * Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed.
   */
  it('TC-PLT01-001-S02 changing an id to another tenant or unit gives nothing and changes nothing', async () => {
    const tenant = new TenantContext();
    type Row = { id: string; tenant_id: string; unit_id: string; value: string };
    const table: Row[] = [];
    class Note extends BaseModel { static override readonly unitColumn: string | null = 'unit_id'; }
    const query = (rows: Row[]) => {
      let out = rows;
      return { where(col: string, v: unknown) { out = out.filter((r) => (r as unknown as Record<string, unknown>)[col] === v); return this; }, rows: () => out };
    };
    let n = 0;
    const note: ProbeResource = {
      name: 'note',
      async plant(scope) { n += 1; const row = { id: `note-${n}`, tenant_id: tenant.requireTenant(), unit_id: scope.unitId, value: 'original' }; table.push(row); return row.id; },
      async read(id) { return Note.forTenant(query(table.filter((r) => r.id === id))).rows()[0]; },
      async write(id) { const hit = Note.forTenant(query(table.filter((r) => r.id === id))).rows()[0]; if (!hit) return false; hit.value = 'changed'; return true; },
      async value(id) { return table.find((r) => r.id === id)?.value; },
    };
    const probe = new TenancyProbe((scope, work) => tenant.run(scope, work));
    const owner = { tenantId: 't-A', unitId: 'unit-A' };
    const other = { tenantId: 't-B', unitId: 'unit-B' };
    expect(await probe.crossTenantRead([note], owner, other)).toEqual([]);
    expect(await probe.crossTenantWrite([note], owner, other)).toEqual([]);

    // The probe really sees a leak: a model that forgets the filter is named.
    const leaky: ProbeResource = { ...note, name: 'leaky-note', read: async (id) => table.find((r) => r.id === id), write: async (id) => { const r = table.find((x) => x.id === id); if (r) r.value = 'changed'; return Boolean(r); } };
    expect((await probe.crossTenantRead([leaky], owner, other)).map((f) => f.probe)).toEqual(['other-tenant-read', 'other-unit-read']);

    // The tenant comes from the verified caller, never from the id, body, path or header of the request.
    const seen: (string | undefined)[] = [];
    const interceptor = new TenantContextInterceptor(tenant);
    const request = { caller: { tenantId: 't-A', unitId: 'unit-A' }, body: { tenantId: 't-B' }, params: { tenantId: 't-B' }, headers: { 'x-tenant-id': 't-B' } };
    await lastValueFrom(interceptor.intercept({ switchToHttp: () => ({ getRequest: () => request }) } as never, { handle: () => { seen.push(tenant.current()?.tenantId); return of(1); } } as CallHandler));
    expect(seen).toEqual(['t-A']);
    expect(() => interceptor.intercept({ switchToHttp: () => ({ getRequest: () => ({ body: { tenantId: 't-B' } }) }) } as never, { handle: () => of(1) } as CallHandler)).toThrow(AccessDeniedException);

    // The database refuses it too: row-level security on every tenant-owned table, set from the same scope.
    const statements = TenantPolicyBuilder.statements('note', { hasUnit: true });
    expect(statements.join('\n')).toMatch(/ENABLE ROW LEVEL SECURITY[\s\S]*FORCE ROW LEVEL SECURITY[\s\S]*CREATE POLICY "note_tenant_isolation"[\s\S]*app\.tenant_id[\s\S]*app\.unit_id/);
    const bound: unknown[][] = [];
    await tenant.run(owner, () => new RlsSession(tenant).bind({ async raw(_sql: string, bindings: readonly unknown[]) { bound.push([...bindings]); } } as never));
    expect(bound).toEqual([['t-A', 'unit-A']]);
    expect(() => tenant.requireTenant()).toThrow();
  });

  /**
   * @tc TC-PLT01-001-S03
   * @ac AC-US-PLT01-001-03
   * @owasp AC-SEC-PLT-03
   * Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused.
   */
  it('TC-PLT01-001-S03 every restricted action called directly as every role is allowed only for the roles that hold its permission', async () => {
    const w = world();
    const roles = [
      { name: 'viewer', permissions: ['order.read'] },
      { name: 'clerk', permissions: ['order.read', 'order.create'] },
      { name: 'manager', permissions: ['order.read', 'order.create', 'order.close'] },
      { name: 'nobody', permissions: [] as string[] },
    ];
    const actions = [
      { name: 'list orders', permission: 'order.read', handler: Orders.prototype.list },
      { name: 'create order', permission: 'order.create', handler: Orders.prototype.create },
      { name: 'close order', permission: 'order.close', handler: Orders.prototype.close },
    ];
    const byName = new Map(actions.map((a) => [a.name, a.handler]));
    for (const r of roles) { w.claimsOf.set(`tok-${r.name}`, { userId: `user-${r.name}`, tenantId: 't-1', unitId: 'unit-1' }); w.reader.seed('t-1', `user-${r.name}`, r.permissions); }
    const visited = await new RbacMatrix().forEachRestrictedAction(actions, roles, async (action, role, expected) => {
      const outcome = await w.guard.canActivate(ctxOf(byName.get(action.name) as () => void, call(`tok-${role.name}`))).then(() => 'allow', () => 'refuse');
      expect(outcome).toBe(expected);
    });
    expect(visited).toBe(12);
    // The decorator on the route is the single source: the same permission the screen uses.
    expect(RequirePermission.forRoute(Orders.prototype.close, Orders)).toBe('order.close');
    // viewer lacks 2, clerk lacks 1, manager none, nobody lacks 3: six refusals, each written to the log.
    expect(w.repo.rows.filter((r) => r.kind === 'refusal')).toHaveLength(6);
  });

  /**
   * @tc TC-PLT01-001-S04
   * @ac AC-US-PLT01-001-04
   * @owasp AC-SEC-PLT-04
   * Given an item that waits for a named holder, when someone else tries to act on it, then it is refused and logged.
   */
  it('TC-PLT01-001-S04 an item waiting for a named holder refuses everyone else, logs it, and does not say whether the item exists', async () => {
    const w = world();
    const table = defineTransitionTable('approval', { waiting: ['approved', 'rejected'], approved: [], rejected: [] });
    const policy = new HolderPolicy(w.audit, new StatusTransitionPolicy());
    const item = { id: 'i-1', holderId: 'u-1', tenantId: 't-1', status: 'waiting' };
    const holder = { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' };
    const someone = { ...holder, userId: 'u-2' };

    await expect(policy.assertHolder(item, holder, { table, to: 'approved' })).resolves.toBeUndefined();
    const real = await policy.assertHolder(item, someone, { table, to: 'approved' }).catch((e: AccessDeniedException) => e);
    const missing = await policy.assertHolder(undefined, someone, { table, to: 'approved' }).catch((e: AccessDeniedException) => e);
    expect(real).toBeInstanceOf(AccessDeniedException);
    expect((real as AccessDeniedException).toBody('r')).toEqual((missing as AccessDeniedException).toBody('r'));
    expect(w.repo.rows.map((r) => [r.kind, r.result, r.actor_id])).toEqual([['refusal', 'refused', 'u-2'], ['refusal', 'refused', 'u-2']]);
    await expect(policy.assertHolder({ ...item, tenantId: 't-2' }, holder, { table, to: 'approved' })).rejects.toBeInstanceOf(AccessDeniedException);
    await expect(policy.assertHolder({ ...item, status: 'approved' }, holder, { table, to: 'rejected' })).rejects.toBeInstanceOf(IllegalTransitionException);
  });

  /**
   * @tc TC-PLT01-001-S05
   * @ac AC-US-PLT01-001-05
   * @owasp AC-SEC-PLT-05
   * Given a role or permission change, when the user makes their next request, then the new rights apply, and the change is in the audit log with who, what and when.
   */
  it('TC-PLT01-001-S05 a change of rights applies on the very next request and is in the audit log with who, what and when', async () => {
    const w = world();
    w.claimsOf.set('tok-9', { userId: 'u-9', tenantId: 't-1', unitId: 'unit-1' });
    w.reader.seed('t-1', 'u-9', ['order.read']);
    await expect(w.guard.canActivate(ctxOf(Orders.prototype.close, call('tok-9')))).rejects.toBeInstanceOf(AccessDeniedException);

    const recorder = new PermissionChangeRecorder(w.audit, () => Date.parse('2026-12-27T10:30:00.000Z'));
    w.reader.seed('t-1', 'u-9', ['order.read', 'order.close']);
    await recorder.record({ actorId: 'admin-1', tenantId: 't-1', unitId: 'unit-1', targetUserId: 'u-9', change: 'permission-granted', name: 'order.close' });
    await expect(w.guard.canActivate(ctxOf(Orders.prototype.close, call('tok-9')))).resolves.toBe(true);

    w.reader.seed('t-1', 'u-9', ['order.read']);
    await recorder.record({ actorId: 'admin-1', tenantId: 't-1', unitId: 'unit-1', targetUserId: 'u-9', change: 'permission-removed', name: 'order.close' });
    await expect(w.guard.canActivate(ctxOf(Orders.prototype.close, call('tok-9')))).rejects.toBeInstanceOf(AccessDeniedException);

    const changes = w.repo.rows.filter((r) => r.kind === 'privilege');
    expect(changes).toHaveLength(2);
    expect(changes[0]).toMatchObject({ actor_id: 'admin-1', tenant_id: 't-1', result: 'applied' });
    expect(changes[0]!.what).toContain('permission-granted order.close for u-9');
    expect(changes[1]!.what).toContain('permission-removed order.close for u-9');
    for (const c of changes) expect(Number.isNaN(Date.parse(c.occurred_at))).toBe(false);
    expect(await w.verifier.verify('t-1')).toMatchObject({ ok: true });
  });
});
