/**
 * @file    idle-session.policy.spec.ts
 * @module  Identity
 * @story   US-CUS02-003
 * @subtask ST-CUS02-003-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the idle limit of a session is the idle seconds plus the notice seconds of its tenant and device kind, never above the longest session; a
 * session unused for longer than the limit is refused with SessionExpiredException (401); a session at the limit or below it passes; the check uses the
 * server clock and the stored last activity, so it never depends on the browser timer.
 */
import { describe, expect, it } from 'vitest';
import { CustomerSessionConfig } from '../../../../config/customer-session.js';
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import { Session } from '../models/session.model.js';
import { InMemoryTenantSettings } from '../ports/tenant-settings.fakes.js';
import { SessionSettingsProvider } from '../services/session-settings-provider.service.js';
import { IdleSessionPolicy } from './idle-session.policy.js';

const NOW = Date.parse('2026-12-27T10:00:00.000Z');
const look = { programmeName: 'Programme', logo: 'https://cdn.example.test/logo.png', assistantName: 'Guide', assistantLabel: 'Guide', languages: ['en', 'hi'] };
const sessionSeenAgo = (seconds: number) => Session.from({
  id: 's1', tenant_id: 't1', owner_id: 'cu1', family_id: 'f1', refresh_hash: '1'.padStart(64, '0'), status: 'active',
  issued_at: new Date(NOW - 7200_000).toISOString(), last_seen_at: new Date(NOW - seconds * 1000).toISOString(), absolute_expires_at: new Date(NOW + 3600_000).toISOString(), ended_reason: null,
});
function setup(platformLongest = 28800, nowMs = NOW) {
  const settings = new InMemoryTenantSettings();
  const policy = new IdleSessionPolicy(new SessionSettingsProvider(settings, new CustomerSessionConfig({}).values()), { session: () => ({ absoluteSeconds: platformLongest }) }, () => nowMs);
  return { settings, policy };
}

describe('IdleSessionPolicy.limitFor', () => {
  it('step 2 is the idle seconds plus the notice seconds of the tenant: 90 + 20 = 110 by default', async () => {
    const { policy } = setup();
    expect(await policy.limitFor('t1', 'kiosk')).toBe(110);
  });

  it('step 1 uses the tenant and the device kind: a phone with its own times has its own limit', async () => {
    const { settings, policy } = setup();
    settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400, phone: { idleSeconds: 300, noticeSeconds: 45 } } });
    expect(await policy.limitFor('t1', 'kiosk')).toBe(150);
    expect(await policy.limitFor('t1', 'phone')).toBe(345);
  });

  it('step 3 never goes above the longest session of the platform or of the tenant', async () => {
    const capped = setup(100);
    expect(await capped.policy.limitFor('t1', 'kiosk')).toBe(100);
    const tenantCap = setup();
    tenantCap.settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 140 } });
    expect(await tenantCap.policy.limitFor('t1', 'kiosk')).toBe(140);
  });

  it('refuses a missing tenant', async () => {
    await expect(setup().policy.limitFor('', 'kiosk')).rejects.toThrow('tenant');
  });
});

describe('IdleSessionPolicy.assertActive', () => {
  it('step 2 passes a session seen one second below the limit and one at the limit', async () => {
    const { policy } = setup();
    await expect(policy.assertActive(sessionSeenAgo(109), 'kiosk')).resolves.toBeUndefined();
    await expect(policy.assertActive(sessionSeenAgo(110), 'kiosk')).resolves.toBeUndefined();
    await expect(policy.assertActive(sessionSeenAgo(0), 'kiosk')).resolves.toBeUndefined();
  });

  it('step 2 refuses a session unused one second above the limit with SessionExpiredException (401)', async () => {
    const { policy } = setup();
    const e = await policy.assertActive(sessionSeenAgo(111), 'kiosk').catch((x) => x);
    expect(e).toBeInstanceOf(SessionExpiredException);
    expect(e.status).toBe(401);
  });

  it('step 3 decides from the server clock and the stored time only: a long quiet session is refused whatever a browser timer did', async () => {
    const { policy } = setup();
    await expect(policy.assertActive(sessionSeenAgo(3600), 'kiosk')).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('step 4 a refresh after the limit is refused in the same way', async () => {
    const { settings, policy } = setup();
    settings.seed('t1', { look, times: { idleSeconds: 60, noticeSeconds: 10, absoluteSeconds: 14400 } });
    await expect(policy.assertActive(sessionSeenAgo(71), 'kiosk')).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(policy.assertActive(sessionSeenAgo(70), 'kiosk')).resolves.toBeUndefined();
  });

  it('the limit of a phone applies to a phone session only', async () => {
    const { settings, policy } = setup();
    settings.seed('t1', { look, times: { idleSeconds: 60, noticeSeconds: 10, absoluteSeconds: 14400, phone: { idleSeconds: 600, noticeSeconds: 60 } } });
    await expect(policy.assertActive(sessionSeenAgo(300), 'phone')).resolves.toBeUndefined();
    await expect(policy.assertActive(sessionSeenAgo(300), 'kiosk')).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('a failure of the settings reaches the caller (a guard that asks refuses the request) and a session without a time is refused', async () => {
    const policy = new IdleSessionPolicy({ forTenant: async () => { throw new Error('settings down'); } }, { session: () => ({ absoluteSeconds: 28800 }) }, () => NOW);
    await expect(policy.assertActive(sessionSeenAgo(1), 'kiosk')).rejects.toThrow('settings down');
    await expect(setup().policy.assertActive({ tenant_id: 't1' } as never, 'kiosk')).rejects.toBeInstanceOf(SessionExpiredException);
  });
});
