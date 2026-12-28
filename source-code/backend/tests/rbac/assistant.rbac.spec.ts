/**
 * @file    assistant.rbac.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the assistant route of this sprint is on the permission matrix with the permission it really carries: the customer role passes, every other role is refused, and it is not on the public-route list.
 */
import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RequirePermission } from '@libs/security';
import { AssistantWindowController } from '../../apps/customer-api/src/controllers/assistant/assistant-window.controller.js';
import { PublicRoutes } from '../../config/public-routes.js';
import { AssistantRbacEntries } from './assistant.rbac.js';
import { RbacMatrix } from './rbac-matrix.js';

const entries = new AssistantRbacEntries();

describe('AssistantRbacEntries', () => {
  it('lists API-AST-01 with the permission the route carries', () => {
    const proto = AssistantWindowController.prototype as unknown as Record<string, object>;
    expect(entries.register().actions.map((a) => a.permission)).toEqual([RequirePermission.forRoute(proto.open!, AssistantWindowController)]);
  });

  it('lets the customer role pass and refuses every other role', async () => {
    const { actions, roles } = entries.register();
    const reader = new InMemoryRolePermissionReader();
    const resolver = new PermissionResolver(reader);
    const visited = await new RbacMatrix().forEachRestrictedAction(actions, roles, async (action, role, expected) => {
      reader.seed('t-1', role.name, role.permissions);
      const got = resolver.has(await resolver.resolve({ tenantId: 't-1', userId: role.name, unitId: 'u' }), action.permission) ? 'allow' : 'refuse';
      expect(got).toBe(role.name === 'customer' ? 'allow' : 'refuse');
      expect(got).toBe(expected);
    });
    expect(visited).toBe(actions.length * roles.length);
  });

  it('is not on the public-route list', () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('POST', '/api/customer/v1/assistant/window')).toBe(false);
  });
});
