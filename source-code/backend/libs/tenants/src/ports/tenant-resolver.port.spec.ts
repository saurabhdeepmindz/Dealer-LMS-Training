/**
 * @file    tenant-resolver.port.spec.ts
 * @module  Tenants
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the contract of the tenant resolver: what a resolved tenant looks like, which status names exist, and that an
 * unknown host, code, key id or tenant gives null (never a guess). The stand-in and the real service are checked against it in
 * their own specs.
 */
import { describe, expect, it } from 'vitest';
import { TENANT_STATUSES, isResolvedTenant, isTenantStatus } from './tenant-resolver.port.js';
import type { ResolvedTenant, TenantResolverPort } from './tenant-resolver.port.js';

const tenant: ResolvedTenant = { tenantId: 't1', code: 'acme', status: 'open' };

describe('tenant statuses', () => {
  it('are the five names of the LLD (open point P-4: the tenants epic owns the final enum)', () => {
    expect([...TENANT_STATUSES]).toEqual(['created', 'configured', 'open', 'suspended', 'offboarded']);
  });

  it('isTenantStatus accepts those names and nothing else', () => {
    for (const s of TENANT_STATUSES) expect(isTenantStatus(s)).toBe(true);
    for (const bad of ['OPEN', 'closed', '', null, undefined, 3]) expect(isTenantStatus(bad)).toBe(false);
  });
});

describe('isResolvedTenant (the contract of the answer)', () => {
  it('accepts a tenant id, a code and a status', () => {
    expect(isResolvedTenant(tenant)).toBe(true);
  });

  it('refuses a missing or empty field, a bad status, or something that is not an object', () => {
    for (const bad of [{ ...tenant, tenantId: '' }, { ...tenant, code: ' ' }, { ...tenant, status: 'gone' }, { code: 'x', status: 'open' }, null, undefined, 'acme', []]) {
      expect(isResolvedTenant(bad)).toBe(false);
    }
  });
});

describe('TenantResolverPort (a reference implementation shows the contract)', () => {
  const port: TenantResolverPort = {
    resolveFromHost: async (h) => (h === 'acme.example.test' ? tenant : null),
    resolveFromCode: async (c) => (c === 'acme' ? tenant : null),
    resolveFromKeyId: async (k) => (k === 'key-1' ? tenant : null),
    statusOf: async (id) => (id === 't1' ? 'open' : null),
  };

  it('answers the tenant for a known host, code and key id, and null for an unknown one', async () => {
    expect(await port.resolveFromHost('acme.example.test')).toEqual(tenant);
    expect(await port.resolveFromCode('acme')).toEqual(tenant);
    expect(await port.resolveFromKeyId('key-1')).toEqual(tenant);
    expect(await port.resolveFromHost('other.example.test')).toBeNull();
    expect(await port.resolveFromCode('other')).toBeNull();
    expect(await port.resolveFromKeyId('key-9')).toBeNull();
  });

  it('answers the status of a known tenant and null for an unknown one', async () => {
    expect(await port.statusOf('t1')).toBe('open');
    expect(await port.statusOf('t9')).toBeNull();
  });
});
