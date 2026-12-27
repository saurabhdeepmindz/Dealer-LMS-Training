/**
 * @file    tenant-settings.fakes.spec.ts
 * @module  Identity
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in answers the look, the session times and the retention of a seeded tenant, copies of them, and null for any other tenant.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryTenantSettings } from './tenant-settings.fakes.js';
import { isSessionTimes, isTenantLook } from './tenant-settings.port.js';

const look = { programmeName: 'Safe Rider', logo: 'logo.png', assistantName: 'Asha', assistantLabel: 'Your guide', languages: ['en', 'hi'] };

describe('InMemoryTenantSettings', () => {
  it('gives the look, the default times and the default retention of a seeded tenant', async () => {
    const s = new InMemoryTenantSettings();
    s.seed('t1', { look });
    expect(isTenantLook(await s.lookFor('t1'))).toBe(true);
    const times = await s.sessionTimes('t1');
    expect(isSessionTimes(times)).toBe(true);
    expect(times).toEqual({ idleSeconds: 90, noticeSeconds: 20, absoluteSeconds: 28800 });
    expect(await s.retentionDays('t1')).toBe(365);
  });

  it('gives the times and the retention it was told', async () => {
    const s = new InMemoryTenantSettings();
    s.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 3600 }, retentionDays: 90 });
    expect(await s.sessionTimes('t1')).toEqual({ idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 3600 });
    expect(await s.retentionDays('t1')).toBe(90);
  });

  it('gives null for a tenant that was not seeded, so one tenant never reads another', async () => {
    const s = new InMemoryTenantSettings();
    s.seed('t1', { look });
    expect(await s.lookFor('t2')).toBeNull();
    expect(await s.sessionTimes('t2')).toBeNull();
    expect(await s.retentionDays('t2')).toBeNull();
  });

  it('gives copies, so a caller cannot change what is kept', async () => {
    const s = new InMemoryTenantSettings();
    s.seed('t1', { look });
    const got = await s.lookFor('t1');
    (got!.languages as string[]).push('xx');
    expect((await s.lookFor('t1'))!.languages).toEqual(['en', 'hi']);
  });

  it('refuses a seed that breaks the port contract', () => {
    const s = new InMemoryTenantSettings();
    expect(() => s.seed('t1', { look: { ...look, languages: [] } })).toThrow(/look/);
    expect(() => s.seed('t1', { look, times: { idleSeconds: 10, noticeSeconds: 20, absoluteSeconds: 100 } })).toThrow(/times/);
    expect(() => s.seed('', { look })).toThrow(/tenant/);
  });
});
