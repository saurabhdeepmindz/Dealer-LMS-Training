/**
 * @file    assessment.rbac.spec.ts
 * @module  Tests
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-19
 * @tc      TC-CUS06-007-S01
 * @ac      AC-SEC-CUS-06-X-01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the four quiz routes built in this sprint (API-ASM-01, 02, 05 and 06) are on the permission matrix with the permission assessment.take: the customer role passes every one, any other role and a caller with no rights are refused on every one, the permission named in the matrix is the one each route really carries, and no quiz route is on the written public-route list. The refusal body and the security-log entry are checked over HTTP in the controller test (TC-CUS06-001-S01).
 */
import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RequirePermission } from '@libs/security';
import { AssessmentController } from '../../apps/customer-api/src/controllers/assessment/assessment.controller.js';
import { PublicRoutes } from '../../config/public-routes.js';
import { RbacMatrix } from './rbac-matrix.js';
import { AssessmentRbacEntries } from './assessment.rbac.js';

const entries = new AssessmentRbacEntries();

describe('AssessmentRbacEntries.register', () => {
  it('lists API-ASM-01, 02, 05 and 06 with the permission each route carries', () => {
    const { actions } = entries.register();
    expect(actions.map((a) => a.name)).toEqual(['API-ASM-01 GET assessment/summary', 'API-ASM-02 POST assessment/attempts', 'API-ASM-05 POST assessment/attempts/{id}/submit', 'API-ASM-06 GET assessment/attempts/{id}/result']);
    const proto = AssessmentController.prototype as unknown as Record<string, object>;
    const carried = ['getSummary', 'startAttempt', 'submitAttempt', 'getResult'].map((m) => RequirePermission.forRoute(proto[m]!, AssessmentController));
    expect(actions.map((a) => a.permission)).toEqual(carried);
    expect(new Set(carried)).toEqual(new Set(['assessment.take']));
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
    expect(roles.map((r) => r.name)).toEqual(expect.arrayContaining(['customer', 'tenant-admin', 'no-rights']));
  });

  it('keeps every quiz route off the written public-route list, and lists the two routes of the next sprint as to come', () => {
    const list = new PublicRouteList(PublicRoutes);
    const { later } = entries.register();
    expect(list.isPublic('GET', '/api/customer/v1/assessment/summary')).toBe(false);
    expect(list.isPublic('POST', '/api/customer/v1/assessment/attempts')).toBe(false);
    expect(list.isPublic('POST', '/api/customer/v1/assessment/attempts/x/submit')).toBe(false);
    expect(list.isPublic('GET', '/api/customer/v1/assessment/attempts/x/result')).toBe(false);
    expect(later).toEqual(['API-ASM-03 GET assessment/attempts/{id} (next sprint)', 'API-ASM-04 PUT assessment/attempts/{id}/answers (next sprint)']);
  });
});
