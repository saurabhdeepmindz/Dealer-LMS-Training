/**
 * @file    permission-resolver.service.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-04
 * @tc      TC-PLT01-001-S03, TC-PLT01-001-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the rights of a caller are read again on every request, so a change applies on the next request;
 * a caller without the right is refused whatever the screen showed.
 */
import { describe, expect, it } from 'vitest';
import { PermissionResolver } from './permission-resolver.service.js';

const CALLER = { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' };

const readerOf = (rights: Record<string, string[]>) => ({
  reads: 0,
  async read(tenantId: string, userId: string): Promise<readonly string[]> {
    this.reads += 1;
    return rights[`${tenantId}/${userId}`] ?? [];
  },
});

describe('PermissionResolver.resolve', () => {
  it('returns the permissions the reader gives for this tenant and user', async () => {
    const resolver = new PermissionResolver(readerOf({ 't-1/u-1': ['course.read', 'course.write'] }));
    const set = await resolver.resolve(CALLER);
    expect([...set].sort()).toEqual(['course.read', 'course.write']);
  });

  it('reads again on every request: a rights change applies on the next request (TC-PLT01-001-S05)', async () => {
    const rights: Record<string, string[]> = { 't-1/u-1': ['course.read'] };
    const reader = readerOf(rights);
    const resolver = new PermissionResolver(reader);
    expect(resolver.has(await resolver.resolve(CALLER), 'course.write')).toBe(false);
    rights['t-1/u-1'] = ['course.read', 'course.write'];
    expect(resolver.has(await resolver.resolve(CALLER), 'course.write')).toBe(true);
    rights['t-1/u-1'] = [];
    expect(resolver.has(await resolver.resolve(CALLER), 'course.read')).toBe(false);
    expect(reader.reads).toBe(3);
  });

  it('keeps no copy between requests: the returned set is a new object each time', async () => {
    const resolver = new PermissionResolver(readerOf({ 't-1/u-1': ['a.b'] }));
    expect(await resolver.resolve(CALLER)).not.toBe(await resolver.resolve(CALLER));
  });

  it('gives an empty set (nothing allowed) when the tenant or the user is missing, without asking the reader', async () => {
    const reader = readerOf({ 't-1/u-1': ['a.b'] });
    const resolver = new PermissionResolver(reader);
    expect((await resolver.resolve({ ...CALLER, tenantId: '' })).size).toBe(0);
    expect((await resolver.resolve({ ...CALLER, userId: undefined as unknown as string })).size).toBe(0);
    expect(reader.reads).toBe(0);
  });

  it('never mixes tenants: the same user id in another tenant has its own rights', async () => {
    const resolver = new PermissionResolver(readerOf({ 't-1/u-1': ['a.b'], 't-2/u-1': [] }));
    expect((await resolver.resolve({ ...CALLER, tenantId: 't-2' })).size).toBe(0);
  });

  it('does not hide a reader failure: the error goes up so the caller can fail closed', async () => {
    const resolver = new PermissionResolver({ read: async () => { throw new Error('store down'); } });
    await expect(resolver.resolve(CALLER)).rejects.toThrow('store down');
  });

  it('ignores entries that are not text', async () => {
    const resolver = new PermissionResolver({ read: async () => ['a.b', 5, null, ''] as unknown as string[] });
    expect([...(await resolver.resolve(CALLER))]).toEqual(['a.b']);
  });
});

describe('PermissionResolver.has (TC-PLT01-001-S03)', () => {
  const resolver = new PermissionResolver(readerOf({}));

  it('is true only when the exact permission is in the set', () => {
    const set = new Set(['course.read']);
    expect(resolver.has(set, 'course.read')).toBe(true);
    expect(resolver.has(set, 'course.write')).toBe(false);
    expect(resolver.has(set, 'course')).toBe(false);
  });

  it('is false for an empty or missing permission name and for a missing set', () => {
    expect(resolver.has(new Set(['a']), '')).toBe(false);
    expect(resolver.has(undefined as unknown as Set<string>, 'a')).toBe(false);
  });
});
