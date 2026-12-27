/**
 * @file    role-permission-reader.fakes.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-14
 * @tc      TC-PLT01-001-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the in-memory reader keeps what a test seeds, per tenant and user, and hands out copies.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryRolePermissionReader } from './role-permission-reader.fakes.js';

describe('InMemoryRolePermissionReader', () => {
  it('returns what was seeded for the tenant and user', async () => {
    const reader = new InMemoryRolePermissionReader();
    reader.seed('t-1', 'u-1', ['a', 'b']);
    expect(await reader.read('t-1', 'u-1')).toEqual(['a', 'b']);
  });

  it('seeding again replaces the rights (a change applies on the next read)', async () => {
    const reader = new InMemoryRolePermissionReader();
    reader.seed('t-1', 'u-1', ['a']);
    reader.seed('t-1', 'u-1', []);
    expect(await reader.read('t-1', 'u-1')).toEqual([]);
  });

  it('keeps tenants apart even when the user id is the same', async () => {
    const reader = new InMemoryRolePermissionReader();
    reader.seed('t-1', 'u-1', ['a']);
    expect(await reader.read('t-2', 'u-1')).toEqual([]);
  });

  it('hands out a copy: changing the answer does not change what is stored', async () => {
    const reader = new InMemoryRolePermissionReader();
    reader.seed('t-1', 'u-1', ['a']);
    (await reader.read('t-1', 'u-1') as string[]).push('evil');
    expect(await reader.read('t-1', 'u-1')).toEqual(['a']);
  });

  it('does not take ids that join into another key (no clash between "a:b"+"c" and "a"+"b:c")', async () => {
    const reader = new InMemoryRolePermissionReader();
    reader.seed('a:b', 'c', ['x']);
    expect(await reader.read('a', 'b:c')).toEqual([]);
  });
});
