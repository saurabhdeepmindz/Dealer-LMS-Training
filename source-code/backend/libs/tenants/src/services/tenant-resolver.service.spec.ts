/**
 * @file    tenant-resolver.service.spec.ts
 * @module  Tenants
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-08
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the tenant resolver finds the tenant from the host name, the tenant code or the key id of a signed call, keeps the
 * answer for a short time, gives null (never a guess) for anything unknown or badly formed, never reads a tenant from a body or a
 * query value, and gives the status fresh every time.
 */
import { describe, expect, it } from 'vitest';
import { CachePort } from '@libs/infrastructure';
import { PLATFORM_TENANT_ID } from '@libs/database';
import { InMemoryTenantResolver, isResolvedTenant } from '../ports/index.js';
import type { TenantResolverPort } from '../ports/index.js';
import { TenantResolverService } from './tenant-resolver.service.js';

class MemoryCache extends CachePort {
  readonly store = new Map<string, { value: string; ttl: number }>();
  gets = 0;
  override async get(key: string): Promise<string | null> {
    this.gets += 1;
    return this.store.get(key)?.value ?? null;
  }
  override async setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean> {
    if (this.store.has(key)) return false;
    this.store.set(key, { value, ttl: ttlSeconds });
    return true;
  }
}
class DownCache extends CachePort {}

function make(cache: CachePort = new MemoryCache()) {
  const source = new InMemoryTenantResolver();
  source.seed({ tenantId: 't1', code: 'acme', status: 'open', hosts: ['learn.acme.example.test'], keyIds: ['key-acme-1'] });
  source.seed({ tenantId: 't2', code: 'beta', status: 'suspended', hosts: ['learn.beta.example.test'], keyIds: ['key-beta-1'] });
  const calls: string[] = [];
  const counting: TenantResolverPort = {
    resolveFromHost: async (h) => (calls.push(`host:${h}`), source.resolveFromHost(h)),
    resolveFromCode: async (c) => (calls.push(`code:${c}`), source.resolveFromCode(c)),
    resolveFromKeyId: async (k) => (calls.push(`key:${k}`), source.resolveFromKeyId(k)),
    statusOf: async (id) => (calls.push(`status:${id}`), source.statusOf(id)),
  };
  return { service: new TenantResolverService(counting, cache, () => ({ cacheSeconds: 30 })), source, calls, cache };
}

describe('TenantResolverService.resolveFromHost', () => {
  it('finds the tenant of a host name, as the port names it', async () => {
    const found = await make().service.resolveFromHost('learn.acme.example.test');
    expect(isResolvedTenant(found)).toBe(true);
    expect(found).toEqual({ tenantId: 't1', code: 'acme', status: 'open' });
  });

  it('keeps the answer for a short time: the second call is served from the cache and the time to live is the setting', async () => {
    const { service, calls, cache } = make();
    await service.resolveFromHost('learn.acme.example.test');
    await service.resolveFromHost('learn.acme.example.test');
    expect(calls).toEqual(['host:learn.acme.example.test']);
    expect([...(cache as MemoryCache).store.values()].map((v) => v.ttl)).toEqual([30]);
  });

  it('treats the same host written in another letter case, with a port or a trailing dot, as the same host (one cache key, one lookup)', async () => {
    const { service, calls } = make();
    for (const h of ['LEARN.acme.example.test', 'learn.acme.example.test:8443', 'learn.acme.example.test.', ' learn.acme.example.test ']) {
      expect((await service.resolveFromHost(h))?.tenantId).toBe('t1');
    }
    expect(calls).toEqual(['host:learn.acme.example.test']);
  });

  it('gives null for an unknown host, and does not keep that answer', async () => {
    const { service, calls, cache } = make();
    expect(await service.resolveFromHost('learn.other.example.test')).toBeNull();
    await service.resolveFromHost('learn.other.example.test');
    expect(calls).toHaveLength(2);
    expect((cache as MemoryCache).store.size).toBe(0);
  });

  it('gives null, without asking the source, for a value that cannot be a host name', async () => {
    const { service, calls } = make();
    for (const bad of ['', ' ', 'a b', 'acme.example.test/path', 'acme.example.test?tenant=t2', 'acme@example.test', 'x'.repeat(300), 'ünï.example.test', 'learn.acme.example.test\r\nX: 1', undefined as unknown as string, 42 as unknown as string]) {
      expect(await service.resolveFromHost(bad)).toBeNull();
    }
    expect(calls).toEqual([]);
  });

  it('keeps hosts of two tenants apart in the cache', async () => {
    const { service } = make();
    expect((await service.resolveFromHost('learn.acme.example.test'))?.tenantId).toBe('t1');
    expect((await service.resolveFromHost('learn.beta.example.test'))?.tenantId).toBe('t2');
    expect((await service.resolveFromHost('learn.acme.example.test'))?.tenantId).toBe('t1');
  });

  it('ignores a cache value that is not a tenant (a damaged or planted entry) and reads the source again', async () => {
    const { service, cache, calls } = make();
    (cache as MemoryCache).store.set('tenant:host:learn.acme.example.test', { value: '{"tenantId":"t9"', ttl: 30 });
    expect((await service.resolveFromHost('learn.acme.example.test'))?.tenantId).toBe('t1');
    (cache as MemoryCache).store.set('tenant:host:learn.beta.example.test', { value: '{"tenantId":"","code":"x","status":"open"}', ttl: 30 });
    expect((await service.resolveFromHost('learn.beta.example.test'))?.tenantId).toBe('t2');
    expect(calls).toHaveLength(2);
  });

  it('goes to the source when the cache is down, and still answers', async () => {
    const { service } = make(new DownCache());
    expect((await service.resolveFromHost('learn.acme.example.test'))?.tenantId).toBe('t1');
  });

  it('lets a failure of the source through (the route answers an error, never a guessed tenant)', async () => {
    const { service, source } = make();
    source.failNext();
    await expect(service.resolveFromHost('learn.acme.example.test')).rejects.toThrow(/failed/);
  });
});

describe('TenantResolverService.resolveFromCode and resolveFromKeyId', () => {
  it('find the tenant of a code and of a key id, and keep the answer for a short time', async () => {
    const { service, calls } = make();
    expect((await service.resolveFromCode('acme'))?.tenantId).toBe('t1');
    expect((await service.resolveFromCode('acme'))?.tenantId).toBe('t1');
    expect((await service.resolveFromKeyId('key-beta-1'))?.tenantId).toBe('t2');
    expect((await service.resolveFromKeyId('key-beta-1'))?.tenantId).toBe('t2');
    expect(calls).toEqual(['code:acme', 'key:key-beta-1']);
  });

  it('give null for an unknown or badly formed code or key id', async () => {
    const { service, calls } = make();
    expect(await service.resolveFromCode('nobody')).toBeNull();
    expect(await service.resolveFromKeyId('key-none')).toBeNull();
    for (const bad of ['', 'a b', "acme'; drop table tenant;--", 'x'.repeat(200), undefined as unknown as string]) {
      expect(await service.resolveFromCode(bad)).toBeNull();
      expect(await service.resolveFromKeyId(bad)).toBeNull();
    }
    expect(calls).toEqual(['code:nobody', 'key:key-none']);
  });

  it('use separate cache keys, so a code can never be taken for a host or a key id', async () => {
    const { service } = make();
    await service.resolveFromCode('acme');
    expect(await service.resolveFromHost('acme')).toBeNull();
    expect(await service.resolveFromKeyId('acme')).toBeNull();
  });
});

describe('TenantResolverService.statusOf', () => {
  it('gives the status fresh every time (it is never cached), so a suspended tenant is refused at once', async () => {
    const { service, source, calls } = make();
    expect(await service.statusOf('t1')).toBe('open');
    source.seed({ tenantId: 't1', code: 'acme', status: 'suspended' });
    expect(await service.statusOf('t1')).toBe('suspended');
    expect(calls).toEqual(['status:t1', 'status:t1']);
  });

  it('gives null for an unknown tenant and for a value that is not a tenant id', async () => {
    const { service } = make();
    expect(await service.statusOf('t9')).toBeNull();
    for (const bad of ['', 'a b', "t1'; --", undefined as unknown as string]) expect(await service.statusOf(bad)).toBeNull();
  });
});

describe('TenantResolverService takes the tenant from the request address only (rule T2)', () => {
  it('has no method that takes a body or a query value: only host, code, key id and tenant id', () => {
    const names = Object.getOwnPropertyNames(TenantResolverService.prototype).filter((n) => n !== 'constructor' && !n.startsWith('_'));
    expect(names.filter((n) => n.startsWith('resolve') || n === 'statusOf').sort()).toEqual(['resolveFromCode', 'resolveFromHost', 'resolveFromKeyId', 'statusOf']);
  });

  it('refuses a time to live that is not a whole number of seconds above zero', async () => {
    const source = new InMemoryTenantResolver();
    for (const bad of [0, -5, 1.5]) await expect(new TenantResolverService(source, new MemoryCache(), () => ({ cacheSeconds: bad })).resolveFromHost('a.example.test')).rejects.toThrow(/options/);
  });
});

describe('TenantResolverService and the reserved platform id (DEF-PLT-006)', () => {
  it('never gives the platform as the tenant of a host, a code or a key, and gives it no status', async () => {
    const { service, source, cache } = make();
    source.seed({ tenantId: PLATFORM_TENANT_ID, code: 'platform', status: 'open', hosts: ['platform.example.test'], keyIds: ['key-platform'] });
    expect(await service.resolveFromHost('platform.example.test')).toBeNull();
    expect(await service.resolveFromCode('platform')).toBeNull();
    expect(await service.resolveFromKeyId('key-platform')).toBeNull();
    expect(await service.statusOf(PLATFORM_TENANT_ID)).toBeNull();
    expect((cache as MemoryCache).store.size).toBe(0);
  });
});
