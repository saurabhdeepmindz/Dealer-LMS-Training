/**
 * @file    certificate.rbac.spec.ts
 * @module  Tests
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-08
 * @tc      supporting test (permission matrix)
 * @ac      AC-SEC-CUS-16-02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the three certificate routes (API-CRT-01 to 03) are on the permission matrix: the customer role passes every one, any role without the right is refused on
 * every one, the permission named in the matrix is the one the route really carries, and no certificate route is on the written public-route list.
 */
import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RequirePermission } from '@libs/security';
import { CertificateController } from '../../apps/customer-api/src/controllers/certificate/certificate.controller.js';
import { PublicRoutes } from '../../config/public-routes.js';
import { RbacMatrix } from './rbac-matrix.js';
import { CertificateRbacEntries } from './certificate.rbac.js';

const entries = new CertificateRbacEntries();

describe('CertificateRbacEntries.register', () => {
  it('lists API-CRT-01, 02 and 03 with the permission each route carries', () => {
    const { actions } = entries.register();
    expect(actions.map((a) => a.name)).toEqual(['API-CRT-01 GET certificates/current', 'API-CRT-02 GET certificates/{id}/pdf', 'API-CRT-03 POST certificates/{id}/share']);
    const proto = CertificateController.prototype as unknown as Record<string, object>;
    const carried = ['current', 'pdf', 'share'].map((m) => RequirePermission.forRoute(proto[m]!, CertificateController));
    expect(actions.map((a) => a.permission)).toEqual(carried);
  });

  it('refuses every role without the right on every route and lets the customer role pass (matrix, straight on the API)', async () => {
    const { actions, roles } = entries.register();
    const reader = new InMemoryRolePermissionReader();
    const resolver = new PermissionResolver(reader);
    const visited = await new RbacMatrix().forEachRestrictedAction(actions, roles, async (action, role, expected) => {
      reader.seed('t-1', role.name, role.permissions);
      const set = await resolver.resolve({ tenantId: 't-1', userId: role.name, unitId: 'u' });
      const got = resolver.has(set, action.permission) ? 'allow' : 'refuse';
      if (got !== expected) throw new Error(`got ${got}`);
      if (role.name === 'customer') expect(got).toBe('allow');
      else expect(got).toBe('refuse');
    });
    expect(visited).toBe(actions.length * roles.length);
    expect(roles.map((r) => r.name)).toContain('customer');
  });

  it('keeps every certificate route off the written public-route list; the public check is listed as to come (API-PUB-01)', () => {
    const list = new PublicRouteList(PublicRoutes);
    const { actions, publicLater } = entries.register();
    expect(actions.length).toBe(3);
    expect(list.isPublic('GET', '/api/customer/v1/certificates/current')).toBe(false);
    expect(list.isPublic('GET', '/api/customer/v1/certificates/x/pdf')).toBe(false);
    expect(list.isPublic('POST', '/api/customer/v1/certificates/x/share')).toBe(false);
    expect(publicLater).toEqual(['API-PUB-01 public check (Sprint S12)']);
  });
});
