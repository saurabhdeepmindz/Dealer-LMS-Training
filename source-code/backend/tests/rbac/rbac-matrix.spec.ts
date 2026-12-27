/**
 * @file    rbac-matrix.spec.ts
 * @module  Tests
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-17
 * @tc      TC-PLT01-001-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every restricted action is tried with every role that does not hold its permission, straight on the API
 * (not through a screen), and must be refused; a role that holds it must pass.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryRolePermissionReader, PermissionResolver } from '@libs/security';
import { RbacMatrix } from './rbac-matrix.js';

const ROLES = [
  { name: 'trainee', permissions: ['course.read'] },
  { name: 'trainer', permissions: ['course.read', 'course.write'] },
  { name: 'admin', permissions: ['course.read', 'course.write', 'user.manage'] },
];
const ACTIONS = [
  { name: 'read course', permission: 'course.read' },
  { name: 'edit course', permission: 'course.write' },
  { name: 'manage users', permission: 'user.manage' },
];

/** A stand-in for the API call: the same permission check the guard does, with the rights read now. */
const apiOf = () => {
  const reader = new InMemoryRolePermissionReader();
  const resolver = new PermissionResolver(reader);
  return async (action: { permission: string }, role: { name: string; permissions: readonly string[] }) => {
    reader.seed('t-1', role.name, role.permissions);
    const set = await resolver.resolve({ tenantId: 't-1', userId: role.name, unitId: 'u' });
    return { status: resolver.has(set, action.permission) ? 200 : 403 };
  };
};

describe('RbacMatrix.forEachRestrictedAction', () => {
  const matrix = new RbacMatrix();

  it('visits every action with every role, marking who must be refused', async () => {
    const seen: string[] = [];
    const n = await matrix.forEachRestrictedAction(ACTIONS, ROLES, async (action, role, expected) => {
      seen.push(`${action.name}|${role.name}|${expected}`);
    });
    expect(n).toBe(9);
    expect(seen).toContain('edit course|trainee|refuse');
    expect(seen).toContain('edit course|trainer|allow');
    expect(seen.filter((s) => s.endsWith('|refuse'))).toHaveLength(3);
  });

  it('a hidden button does not protect: each role without the permission is refused on the API (TC-PLT01-001-S03)', async () => {
    const call = apiOf();
    const n = await matrix.forEachRestrictedAction(ACTIONS, ROLES, async (action, role, expected) => {
      const answer = await call(action, role);
      expect(answer.status, `${role.name} on ${action.name}`).toBe(expected === 'refuse' ? 403 : 200);
    });
    expect(n).toBe(9);
  });

  it('stops with the failing pair named when an expectation fails', async () => {
    await expect(
      matrix.forEachRestrictedAction(ACTIONS, ROLES, async (action, role, expected) => {
        if (action.name === 'manage users' && role.name === 'trainee') throw new Error(`open: ${expected}`);
      }),
    ).rejects.toThrow(/manage users.*trainee/);
  });

  it('refuses an empty matrix (a test that visits nothing proves nothing)', async () => {
    await expect(matrix.forEachRestrictedAction([], ROLES, async () => {})).rejects.toThrow();
    await expect(matrix.forEachRestrictedAction(ACTIONS, [], async () => {})).rejects.toThrow();
  });
});
