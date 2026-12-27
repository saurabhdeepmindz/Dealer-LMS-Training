/**
 * @file    tenant-minimum-set-reader.port.spec.ts
 * @module  Reports
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-04
 * @tc      TC-PLT02-003-C02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the contract of the reader of tenant facts (TBD-PLT02-02): what a good answer looks like, and what is refused as
 * an answer. The stand-in is checked against this contract in its own spec (Task 20).
 */
import { describe, expect, it } from 'vitest';
import { isTenantFacts } from './tenant-minimum-set-reader.port.js';
import type { TenantFacts, TenantMinimumSetReaderPort } from './tenant-minimum-set-reader.port.js';

const facts: TenantFacts = { tenantId: 't1', environment: 'shared', languages: 2, branding: true, publishedLessons: 1, dealers: 1, tenantAdministrators: 1, runningServices: 6 };

describe('isTenantFacts (the contract of the answer)', () => {
  it('accepts a complete answer', () => {
    expect(isTenantFacts(facts)).toBe(true);
    expect(isTenantFacts({ ...facts, environment: 'own', languages: 0, branding: false })).toBe(true);
  });

  it('refuses an answer with a field missing, of the wrong kind or out of range', () => {
    const { branding: _b, ...noBranding } = facts;
    expect(isTenantFacts(noBranding)).toBe(false);
    for (const bad of [{ ...facts, tenantId: '' }, { ...facts, environment: 'cloud' }, { ...facts, languages: -1 }, { ...facts, dealers: 1.5 }, { ...facts, branding: 'yes' }, { ...facts, runningServices: '6' }]) {
      expect(isTenantFacts(bad)).toBe(false);
    }
    for (const bad of [null, undefined, 'facts', 7, []]) expect(isTenantFacts(bad)).toBe(false);
  });

  it('is the shape a reader port must give: read(tenantId) answers the facts or null for a tenant that does not exist', async () => {
    const reader: TenantMinimumSetReaderPort = { read: async (id) => (id === 't1' ? facts : null) };
    expect(isTenantFacts(await reader.read('t1'))).toBe(true);
    expect(await reader.read('nobody')).toBeNull();
  });
});
