/**
 * @file    role-permission-reader.port.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-13
 * @tc      TC-PLT01-001-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the port that reads rights has no rights of its own: a reader must implement it, and the resolver accepts any reader.
 */
import { describe, expect, it } from 'vitest';
import { RolePermissionReaderPort } from './role-permission-reader.port.js';
import { PermissionResolver } from '../services/permission-resolver.service.js';

class Fixed extends RolePermissionReaderPort {
  override async read(tenantId: string, userId: string): Promise<readonly string[]> {
    return tenantId === 't-1' && userId === 'u-1' ? ['course.read'] : [];
  }
}

class Empty extends RolePermissionReaderPort {}

describe('RolePermissionReaderPort', () => {
  it('refuses to answer when a reader did not implement read (no default rights)', async () => {
    await expect(new Empty().read('t-1', 'u-1')).rejects.toThrow(/not implemented/);
  });

  it('is a type PermissionResolver accepts, and the answer reaches the resolver unchanged', async () => {
    const resolver = new PermissionResolver(new Fixed());
    const set = await resolver.resolve({ tenantId: 't-1', userId: 'u-1', unitId: 'x' });
    expect(resolver.has(set, 'course.read')).toBe(true);
    expect((await resolver.resolve({ tenantId: 't-2', userId: 'u-1', unitId: 'x' })).size).toBe(0);
  });

  it('a resolver on a reader that was not implemented fails closed (the error goes up, no rights are invented)', async () => {
    await expect(new PermissionResolver(new Empty()).resolve({ tenantId: 't-1', userId: 'u-1', unitId: 'x' })).rejects.toThrow();
  });
});
