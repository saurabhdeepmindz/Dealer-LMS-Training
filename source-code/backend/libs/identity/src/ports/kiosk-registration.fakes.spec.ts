/**
 * @file    kiosk-registration.fakes.spec.ts
 * @module  Identity
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in registers a kiosk once; a repeat keeps one record; another tenant keeps its own.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryKioskRegistration } from './kiosk-registration.fakes.js';
import { isKioskRegistration } from './kiosk-registration.port.js';

describe('InMemoryKioskRegistration', () => {
  it('registers a new kiosk once and says it is new', async () => {
    const k = new InMemoryKioskRegistration();
    const first = await k.registerOnce('t1', 'd1', 'k1');
    expect(isKioskRegistration(first)).toBe(true);
    expect(first).toEqual({ kioskId: 'k1', dealerId: 'd1', created: true });
  });

  it('a repeat for the same kiosk keeps one record and says it is not new', async () => {
    const k = new InMemoryKioskRegistration();
    await k.registerOnce('t1', 'd1', 'k1');
    expect((await k.registerOnce('t1', 'd1', 'k1')).created).toBe(false);
    expect(k.count).toBe(1);
  });

  it('keeps one record per tenant, dealer and kiosk', async () => {
    const k = new InMemoryKioskRegistration();
    await k.registerOnce('t1', 'd1', 'k1');
    await k.registerOnce('t2', 'd1', 'k1');
    await k.registerOnce('t1', 'd2', 'k1');
    expect(k.count).toBe(3);
  });

  it('a seeded kiosk is not created again', async () => {
    const k = new InMemoryKioskRegistration();
    k.seed('t1', 'd1', 'k9');
    expect((await k.registerOnce('t1', 'd1', 'k9')).created).toBe(false);
  });

  it('refuses a call with a missing value', async () => {
    await expect(new InMemoryKioskRegistration().registerOnce('t1', '', 'k1')).rejects.toThrow(/needed/);
  });
});
