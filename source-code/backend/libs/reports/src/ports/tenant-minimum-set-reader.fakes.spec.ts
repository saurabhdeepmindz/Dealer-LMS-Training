/**
 * @file    tenant-minimum-set-reader.fakes.spec.ts
 * @module  Reports
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-05
 * @tc      TC-PLT02-003-C02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in of the tenant facts reader answers as the port says (the contract check TC-PLT02-003-C02), can be told
 * what to return (seed) and when to fail (failNext), keeps tenants apart and changes nothing when it is read.
 */
import { describe, expect, it } from 'vitest';
import { isTenantFacts } from './tenant-minimum-set-reader.port.js';
import type { TenantMinimumSetReaderPort } from './tenant-minimum-set-reader.port.js';
import { InMemoryTenantMinimumSetReader } from './tenant-minimum-set-reader.fakes.js';

const full = { environment: 'shared', languages: 2, branding: true, publishedLessons: 1, dealers: 1, tenantAdministrators: 1, runningServices: 6 } as const;

describe('InMemoryTenantMinimumSetReader against the contract of the port', () => {
  it('can be used where the port is expected', async () => {
    const reader: TenantMinimumSetReaderPort = new InMemoryTenantMinimumSetReader();
    expect(await reader.read('t1')).toBeNull();
  });

  it('answers with facts of the shape the port names (the contract check)', async () => {
    const reader = new InMemoryTenantMinimumSetReader();
    reader.seed('t1', full);
    expect(isTenantFacts(await reader.read('t1'))).toBe(true);
    expect(await reader.read('t1')).toEqual({ tenantId: 't1', ...full });
  });

  it('gives null for a tenant that was never seeded, and keeps tenants apart', async () => {
    const reader = new InMemoryTenantMinimumSetReader();
    reader.seed('t1', full);
    reader.seed('t2', { ...full, branding: false, languages: 0 });
    expect(await reader.read('t3')).toBeNull();
    expect((await reader.read('t1'))?.branding).toBe(true);
    expect((await reader.read('t2'))?.branding).toBe(false);
  });

  it('seeds a new tenant with what is given and nothing else (no language, no lesson, no dealer, no administrator)', async () => {
    const reader = new InMemoryTenantMinimumSetReader();
    reader.seed('t-new');
    expect(await reader.read('t-new')).toEqual({ tenantId: 't-new', environment: 'shared', languages: 0, branding: false, publishedLessons: 0, dealers: 0, tenantAdministrators: 0, runningServices: 6 });
  });

  it('gives a copy, so the caller cannot change what the stand-in holds', async () => {
    const reader = new InMemoryTenantMinimumSetReader();
    reader.seed('t1', full);
    const a = (await reader.read('t1')) as { languages: number };
    a.languages = 99;
    expect((await reader.read('t1'))?.languages).toBe(2);
  });

  it('fails once when told to (failNext), then answers again', async () => {
    const reader = new InMemoryTenantMinimumSetReader();
    reader.seed('t1', full);
    reader.failNext();
    await expect(reader.read('t1')).rejects.toThrow(/failed/);
    expect(isTenantFacts(await reader.read('t1'))).toBe(true);
  });

  it('records each read and changes nothing by it (reading is read only)', async () => {
    const reader = new InMemoryTenantMinimumSetReader();
    reader.seed('t1', full);
    const before = JSON.stringify(await reader.read('t1'));
    await reader.read('t1');
    await reader.read('t9');
    expect(reader.reads).toEqual(['t1', 't1', 't9']);
    expect(JSON.stringify(await reader.read('t1'))).toBe(before);
  });

  it('refuses to seed with an empty tenant id or facts that are out of range', () => {
    const reader = new InMemoryTenantMinimumSetReader();
    expect(() => reader.seed('', full)).toThrow(/seed/);
    expect(() => reader.seed('t1', { ...full, languages: -1 })).toThrow(/seed/);
  });
});
