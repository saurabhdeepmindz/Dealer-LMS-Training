/**
 * @file    minimum-set.policy.spec.ts
 * @module  Reports
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the minimum set a tenant needs before it opens is five items (languages, branding, one published lesson, a dealer,
 * a Tenant Administrator); each count rule is tested one below, at and one above its limit.
 */
import { describe, expect, it } from 'vitest';
import type { TenantFacts } from '../ports/tenant-minimum-set-reader.port.js';
import { MinimumSetPolicy } from './minimum-set.policy.js';

const full: TenantFacts = { tenantId: 't1', environment: 'shared', languages: 1, branding: true, publishedLessons: 1, dealers: 1, tenantAdministrators: 1, runningServices: 6 };
const metBy = (policy: MinimumSetPolicy, facts: TenantFacts): Record<string, boolean> => Object.fromEntries(policy.items().map((i) => [i.item, i.isMet(facts)]));

describe('MinimumSetPolicy.items', () => {
  it('lists the five items of the minimum set, by plain names', () => {
    expect(new MinimumSetPolicy().items().map((i) => i.item)).toEqual(['languages', 'branding', 'published-lesson', 'dealer', 'tenant-administrator']);
  });

  it('meets every item for a tenant that has all of them', () => {
    expect(Object.values(metBy(new MinimumSetPolicy(), full)).every(Boolean)).toBe(true);
  });

  it.each([
    ['languages', 'languages'],
    ['published-lesson', 'publishedLessons'],
    ['dealer', 'dealers'],
    ['tenant-administrator', 'tenantAdministrators'],
  ] as const)('%s: one below the limit is missing, the limit and one above are met', (item, field) => {
    const policy = new MinimumSetPolicy();
    expect(metBy(policy, { ...full, [field]: 0 })[item]).toBe(false);
    expect(metBy(policy, { ...full, [field]: 1 })[item]).toBe(true);
    expect(metBy(policy, { ...full, [field]: 2 })[item]).toBe(true);
  });

  it('branding is met only when it is set', () => {
    const policy = new MinimumSetPolicy();
    expect(metBy(policy, { ...full, branding: false }).branding).toBe(false);
    expect(metBy(policy, full).branding).toBe(true);
  });

  it('uses the limits it is given (the owner may ask for more than one language)', () => {
    const policy = new MinimumSetPolicy({ languages: 2, publishedLessons: 3, dealers: 1, tenantAdministrators: 1 });
    expect(metBy(policy, { ...full, languages: 1 }).languages).toBe(false);
    expect(metBy(policy, { ...full, languages: 2 }).languages).toBe(true);
    expect(metBy(policy, { ...full, publishedLessons: 2 })['published-lesson']).toBe(false);
    expect(metBy(policy, { ...full, publishedLessons: 3 })['published-lesson']).toBe(true);
  });

  it('refuses a limit that is not a whole number above zero', () => {
    for (const bad of [0, -1, 1.5, Number.NaN]) expect(() => new MinimumSetPolicy({ languages: bad, publishedLessons: 1, dealers: 1, tenantAdministrators: 1 })).toThrow(/limit/);
  });

  it('does not change the environment or the services: they are not part of the minimum set', () => {
    const policy = new MinimumSetPolicy();
    expect(metBy(policy, { ...full, environment: 'own', runningServices: 0 })).toEqual(metBy(policy, full));
  });
});
