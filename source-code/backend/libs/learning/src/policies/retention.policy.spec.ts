/**
 * @file    retention.policy.spec.ts
 * @module  Learning
 * @story   US-CUS02-006
 * @subtask ST-CUS02-006-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the cut-off date before which a tenant's progress may be removed is now minus the tenant's retention days; a tenant with no retention rule has no
 * cut-off (nothing is removed); a bad value from the settings is refused; the rule reads only the tenant setting and no person data. Each limit is tested one below
 * and one above.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryTenantSettings } from '@libs/identity';
import { RetentionPolicy } from './retention.policy.js';

const NOW = Date.parse('2026-12-27T12:00:00.000Z');
const DAY = 86_400_000;
const look = { programmeName: 'P', logo: 'https://cdn.example.test/l.png', assistantName: 'G', assistantLabel: 'G', languages: ['en'] };
const times = { idleSeconds: 90, noticeSeconds: 20, absoluteSeconds: 28800 };
const make = (days: number | null | undefined, extra: Record<string, unknown> = {}) => {
  const s = new InMemoryTenantSettings();
  if (days !== null) s.seed('t1', { look, times, ...(days === undefined ? {} : { retentionDays: days }), ...extra } as never);
  return new RetentionPolicy(s, () => NOW);
};

describe('RetentionPolicy.cutoffFor', () => {
  it('step 2 gives now minus the retention days of the tenant: 30 days, and 31 days is one day earlier', async () => {
    expect(await make(30).cutoffFor('t1')).toBe(new Date(NOW - 30 * DAY).toISOString());
    expect(await make(31).cutoffFor('t1')).toBe(new Date(NOW - 31 * DAY).toISOString());
  });
  it('step 1 uses the setting of the tenant itself: one day (the smallest) and a tenant that has the stand-in default of 365 days', async () => {
    expect(await make(1).cutoffFor('t1')).toBe(new Date(NOW - DAY).toISOString());
    expect(await make(undefined).cutoffFor('t1')).toBe(new Date(NOW - 365 * DAY).toISOString());
  });
  it('step 1 a tenant with no settings, or with no retention rule, has no cut-off, so nothing is removed', async () => {
    expect(await make(null).cutoffFor('t1')).toBeUndefined();
    expect(await make(30).cutoffFor('t-other')).toBeUndefined();
    expect(await new RetentionPolicy({ retentionDays: async () => null }, () => NOW).cutoffFor('t1')).toBeUndefined();
  });
  it('refuses a retention period that is not a whole number of days from 1 (0, a fraction, a negative number, a text), so a bad setting never removes everything', async () => {
    for (const bad of [0, 0.5, -3, Number.NaN, '30' as never]) {
      await expect(new RetentionPolicy({ retentionDays: async () => bad as number }, () => NOW).cutoffFor('t1')).rejects.toThrow(/retention/);
    }
  });
  it('refuses a missing tenant', async () => {
    await expect(make(30).cutoffFor('')).rejects.toThrow(/tenant/);
  });
  it('step 3 asks the settings door for the retention days only and reads no person data', async () => {
    const calls: string[] = [];
    const probe = new Proxy({ retentionDays: async () => 30 } as Record<string, unknown>, { get: (t, k) => { calls.push(String(k)); return t[k as string]; } });
    await new RetentionPolicy(probe as never, () => NOW).cutoffFor('t1');
    expect(calls).toEqual(['retentionDays']);
  });
});
