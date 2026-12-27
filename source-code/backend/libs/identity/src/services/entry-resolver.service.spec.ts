/**
 * @file    entry-resolver.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-04
 * @tc      TC-CUS01-001-J01, TC-CUS01-001-J02, TC-CUS01-001-J03, TC-CUS01-001-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the entry resolver gives the look, the dealer name and the state for a good dealer token; registers a kiosk once; says DEALER_INACTIVE for a deactivated dealer; and gives the standard 404 with no data for a changed, unknown or hostile token or a failing port.
 */
import { describe, expect, it } from 'vitest';
import { EntryNotFoundException } from '../errors/entry-not-found.exception.js';
import { InMemoryDealerTokenVerifier } from '../ports/dealer-token.fakes.js';
import { InMemoryKioskRegistration } from '../ports/kiosk-registration.fakes.js';
import { InMemoryTenantSettings } from '../ports/tenant-settings.fakes.js';
import { EntryResolver } from './entry-resolver.service.js';

const look = { programmeName: 'Safe Rider', logo: 'logo.png', assistantName: 'Asha', assistantLabel: 'Your guide', languages: ['en', 'hi'] };
const dealer = { tenantId: 't1', dealerId: 'd1', dealerName: 'North Motors', dealerActive: true };

const setup = () => {
  const tokens = new InMemoryDealerTokenVerifier();
  const settings = new InMemoryTenantSettings();
  const kiosks = new InMemoryKioskRegistration();
  settings.seed('t1', { look });
  tokens.seed('good-token', dealer);
  return { tokens, settings, kiosks, resolver: new EntryResolver({ tokens, settings, kiosks }) };
};

describe('EntryResolver.resolve', () => {
  it('J01 returns the tenant look, the dealer name and the state ACTIVE for a valid token', async () => {
    const { resolver } = setup();
    const r = await resolver.resolve({ dealerToken: 'good-token', language: 'hi' });
    expect(r).toEqual({ state: 'ACTIVE', tenantId: 't1', dealerName: 'North Motors', look, language: 'hi' });
  });

  it('starts in the first language of the tenant when the asked one is not offered or is hostile', async () => {
    const { resolver } = setup();
    expect((await resolver.resolve({ dealerToken: 'good-token', language: 'fr' })).language).toBe('en');
    expect((await resolver.resolve({ dealerToken: 'good-token', language: 'hi\r\nSet-Cookie: a=b' })).language).toBe('en');
    expect((await resolver.resolve({ dealerToken: 'good-token' })).language).toBe('en');
  });

  it('J02 registers a kiosk against the dealer once, and a repeat keeps one record', async () => {
    const { resolver, tokens, kiosks } = setup();
    tokens.seed('kiosk-token', { ...dealer, kioskId: 'k1' });
    await resolver.resolve({ dealerToken: 'kiosk-token' });
    await resolver.resolve({ dealerToken: 'kiosk-token' });
    expect(kiosks.count).toBe(1);
  });

  it('registers no kiosk for a phone link (no kiosk id)', async () => {
    const { resolver, kiosks } = setup();
    await resolver.resolve({ dealerToken: 'good-token' });
    expect(kiosks.count).toBe(0);
  });

  it('J03 returns DEALER_INACTIVE for a deactivated dealer, and registers no kiosk from it', async () => {
    const { resolver, tokens, kiosks } = setup();
    tokens.seed('old-token', { ...dealer, dealerActive: false, kioskId: 'k2' });
    const r = await resolver.resolve({ dealerToken: 'old-token' });
    expect(r.state).toBe('DEALER_INACTIVE');
    expect(kiosks.count).toBe(0);
  });

  it('J03 / S02 a token that is missing, changed by hand or unknown gives the standard 404 and no data', async () => {
    const { resolver } = setup();
    for (const bad of ['good-token-x', 'GOOD-TOKEN', 'other', '', undefined, null, 42, 'a'.repeat(600)]) {
      const err = await resolver.resolve({ dealerToken: bad as never }).catch((e: unknown) => e);
      expect(err).toBeInstanceOf(EntryNotFoundException);
      expect((err as EntryNotFoundException).status).toBe(404);
    }
    await expect(resolver.resolve(undefined as never)).rejects.toBeInstanceOf(EntryNotFoundException);
  });

  it('S02 the refusal body names no tenant, dealer or token', async () => {
    const { resolver } = setup();
    const err = (await resolver.resolve({ dealerToken: 'good-token-x' }).catch((e: unknown) => e)) as EntryNotFoundException;
    expect(JSON.stringify(err.toBody('req-12345678'))).not.toMatch(/t1|d1|North|good-token/);
  });

  it('S02 a token with a line break or script text is refused before the port is asked', async () => {
    const { resolver, tokens } = setup();
    for (const hostile of ['good-token\r\nX-Evil: 1', 'good-token\n', '<script>alert(1)</script>\u2028']) {
      await expect(resolver.resolve({ dealerToken: hostile })).rejects.toBeInstanceOf(EntryNotFoundException);
    }
    expect(tokens.asked.some((t) => /[\r\n\u2028]/.test(t))).toBe(false);
  });

  it('S02 fails closed: a failing token port gives the standard 404, not the data and not a 500', async () => {
    const { resolver, tokens } = setup();
    tokens.failNext();
    await expect(resolver.resolve({ dealerToken: 'good-token' })).rejects.toBeInstanceOf(EntryNotFoundException);
  });

  it('gives the standard 404 when the tenant has no settings, so nothing half-open is shown', async () => {
    const { resolver, tokens } = setup();
    tokens.seed('no-look', { ...dealer, tenantId: 't9' });
    await expect(resolver.resolve({ dealerToken: 'no-look' })).rejects.toBeInstanceOf(EntryNotFoundException);
  });

  it('does not mix tenants: the look is the look of the tenant of the token', async () => {
    const { resolver, tokens, settings } = setup();
    settings.seed('t2', { look: { ...look, programmeName: 'Other Programme' } });
    tokens.seed('t2-token', { ...dealer, tenantId: 't2' });
    expect((await resolver.resolve({ dealerToken: 't2-token' })).look.programmeName).toBe('Other Programme');
    expect((await resolver.resolve({ dealerToken: 'good-token' })).look.programmeName).toBe('Safe Rider');
  });
});
