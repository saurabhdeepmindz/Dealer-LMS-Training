/**
 * @file    tenant-resolver.fakes.spec.ts
 * @module  Tenants
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-09
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in of the tenant resolver answers as the port says (checked with the contract functions of the port),
 * can be told what to return (seed) and when to fail (failNext), never guesses a tenant for an unknown host, code or key id, and
 * treats a host name the same way whatever its letter case, port or trailing dot.
 */
import { describe, expect, it } from 'vitest';
import { isResolvedTenant, isTenantStatus } from './tenant-resolver.port.js';
import type { TenantResolverPort } from './tenant-resolver.port.js';
import { InMemoryTenantResolver } from './tenant-resolver.fakes.js';

const acme = { tenantId: 't1', code: 'acme', status: 'open' as const, hosts: ['learn.acme.example.test'], keyIds: ['key-acme-1'] };

function make() {
  const resolver = new InMemoryTenantResolver();
  resolver.seed(acme);
  resolver.seed({ tenantId: 't2', code: 'beta', status: 'suspended', hosts: ['learn.beta.example.test'], keyIds: ['key-beta-1'] });
  return resolver;
}

describe('InMemoryTenantResolver against the contract of the port', () => {
  it('can be used where the port is expected', async () => {
    const port: TenantResolverPort = make();
    expect(await port.statusOf('t1')).toBe('open');
  });

  it('resolves a seeded tenant from its host, code and key id, with the shape the port names', async () => {
    const r = make();
    for (const got of [await r.resolveFromHost('learn.acme.example.test'), await r.resolveFromCode('acme'), await r.resolveFromKeyId('key-acme-1')]) {
      expect(isResolvedTenant(got)).toBe(true);
      expect(got).toEqual({ tenantId: 't1', code: 'acme', status: 'open' });
    }
  });

  it('gives null (never a guess) for an unknown host, code, key id or tenant, and for a value that is not text', async () => {
    const r = make();
    expect(await r.resolveFromHost('learn.other.example.test')).toBeNull();
    expect(await r.resolveFromCode('other')).toBeNull();
    expect(await r.resolveFromKeyId('key-other')).toBeNull();
    expect(await r.statusOf('t9')).toBeNull();
    expect(await r.resolveFromHost(undefined as unknown as string)).toBeNull();
    expect(await r.resolveFromCode('')).toBeNull();
  });

  it('keeps tenants apart', async () => {
    const r = make();
    expect((await r.resolveFromHost('learn.beta.example.test'))?.tenantId).toBe('t2');
    expect((await r.resolveFromKeyId('key-beta-1'))?.status).toBe('suspended');
    expect(await r.resolveFromHost('learn.acme.example.test')).not.toEqual(await r.resolveFromHost('learn.beta.example.test'));
  });

  it('answers a status that is one of the status names', async () => {
    const r = make();
    expect(isTenantStatus(await r.statusOf('t1'))).toBe(true);
    expect(await r.statusOf('t2')).toBe('suspended');
  });

  it('treats a host name the same whatever its letter case, port or trailing dot', async () => {
    const r = make();
    for (const host of ['LEARN.ACME.EXAMPLE.TEST', 'learn.acme.example.test:8443', 'learn.acme.example.test.', ' learn.acme.example.test ']) {
      expect((await r.resolveFromHost(host))?.tenantId).toBe('t1');
    }
  });

  it('changes the status when seeded again (a tenant that is suspended later)', async () => {
    const r = make();
    r.seed({ ...acme, status: 'suspended' });
    expect(await r.statusOf('t1')).toBe('suspended');
  });

  it('fails once when told to (failNext) on any of the four calls, then answers again', async () => {
    const r = make();
    for (const call of [() => r.resolveFromHost('learn.acme.example.test'), () => r.resolveFromCode('acme'), () => r.resolveFromKeyId('key-acme-1'), () => r.statusOf('t1')]) {
      r.failNext();
      await expect(call()).rejects.toThrow(/failed/);
      expect(await call()).not.toBeNull();
    }
  });

  it('refuses to seed a tenant with a bad id, code or status', () => {
    const r = new InMemoryTenantResolver();
    expect(() => r.seed({ ...acme, tenantId: '' })).toThrow(/seed/);
    expect(() => r.seed({ ...acme, code: ' ' })).toThrow(/seed/);
    expect(() => r.seed({ ...acme, status: 'gone' as never })).toThrow(/seed/);
  });
});
