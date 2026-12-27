/**
 * @file    session-settings-provider.service.spec.ts
 * @module  Identity
 * @story   US-CUS02-001
 * @subtask ST-CUS02-001-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the idle, notice and longest-session seconds of a tenant are read from the settings port on every call (a change shows at the next read);
 * a phone with no phone time gets the kiosk values; a tenant with no settings gets the typed defaults; nothing comes from the request and a bad answer of the
 * port stops the call.
 */
import { describe, expect, it } from 'vitest';
import { CustomerSessionConfig } from '../../../../config/customer-session.js';
import { InMemoryTenantSettings } from '../ports/tenant-settings.fakes.js';
import { SessionSettingsProvider } from './session-settings-provider.service.js';

const look = { programmeName: 'Programme', logo: 'https://cdn.example.test/logo.png', assistantName: 'Guide', assistantLabel: 'Guide', languages: ['en', 'hi'] };
const defaults = new CustomerSessionConfig({}).values();
const make = () => {
  const settings = new InMemoryTenantSettings();
  return { settings, provider: new SessionSettingsProvider(settings, defaults) };
};

describe('SessionSettingsProvider.forTenant', () => {
  it('step 1 gives the idle, notice and longest seconds the tenant set, for a kiosk', async () => {
    const { settings, provider } = make();
    settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400 } });
    expect(await provider.forTenant('t1', 'kiosk')).toEqual({ idleSeconds: 120, noticeSeconds: 30, longestSeconds: 14400, deviceKind: 'kiosk' });
  });

  it('step 1 reads the port on every call, so a change shows at the next read', async () => {
    const { settings, provider } = make();
    settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400 } });
    expect((await provider.forTenant('t1', 'kiosk')).idleSeconds).toBe(120);
    settings.seed('t1', { look, times: { idleSeconds: 200, noticeSeconds: 40, absoluteSeconds: 14400 } });
    expect((await provider.forTenant('t1', 'kiosk')).idleSeconds).toBe(200);
  });

  it('step 2 a phone with no phone time gets the kiosk values', async () => {
    const { settings, provider } = make();
    settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400 } });
    expect(await provider.forTenant('t1', 'phone')).toEqual({ idleSeconds: 120, noticeSeconds: 30, longestSeconds: 14400, deviceKind: 'phone' });
  });

  it('step 2 a phone time the tenant set applies on phones only', async () => {
    const { settings, provider } = make();
    settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400, phone: { idleSeconds: 300, noticeSeconds: 45 } } });
    expect(await provider.forTenant('t1', 'phone')).toEqual({ idleSeconds: 300, noticeSeconds: 45, longestSeconds: 14400, deviceKind: 'phone' });
    expect(await provider.forTenant('t1', 'kiosk')).toEqual({ idleSeconds: 120, noticeSeconds: 30, longestSeconds: 14400, deviceKind: 'kiosk' });
  });

  it('step 3 a tenant that set nothing gets the typed defaults (90 and 20 seconds, 8 hours)', async () => {
    const { provider } = make();
    expect(await provider.forTenant('unknown', 'kiosk')).toEqual({ idleSeconds: 90, noticeSeconds: 20, longestSeconds: 28800, deviceKind: 'kiosk' });
  });

  it('step 3 the defaults are the ones of the typed configuration, not numbers of the class', async () => {
    const settings = new InMemoryTenantSettings();
    const provider = new SessionSettingsProvider(settings, new CustomerSessionConfig({ CUS_SESSION_IDLE_SECONDS: '150', CUS_SESSION_NOTICE_SECONDS: '25' }).values());
    expect(await provider.forTenant('unknown', 'phone')).toMatchObject({ idleSeconds: 150, noticeSeconds: 25 });
  });

  it('step 4 refuses a missing tenant or a device kind that is not kiosk or phone (nothing is taken from the request)', async () => {
    const { provider } = make();
    await expect(provider.forTenant('', 'kiosk')).rejects.toThrow('tenant');
    await expect(provider.forTenant('t1', 'tablet' as never)).rejects.toThrow('device kind');
  });

  it('refuses an answer of the port that breaks its contract and never passes it on', async () => {
    const provider = new SessionSettingsProvider({ sessionTimes: async () => ({ idleSeconds: 20, noticeSeconds: 30, absoluteSeconds: 10 }) }, defaults);
    await expect(provider.forTenant('t1', 'kiosk')).rejects.toThrow('port contract');
  });

  it('lets the failure of the port reach the caller, so a guard that asks can refuse the request', async () => {
    const provider = new SessionSettingsProvider({ sessionTimes: async () => { throw new Error('settings service down'); } }, defaults);
    await expect(provider.forTenant('t1', 'kiosk')).rejects.toThrow('settings service down');
  });
});
