/**
 * @file    kiosk-registration.port.spec.ts
 * @module  Identity
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the contract of the kiosk registration port is a shape: kiosk, dealer and whether the record is new.
 */
import { describe, expect, it } from 'vitest';
import { isKioskRegistration } from './kiosk-registration.port.js';

describe('KioskRegistrationPort contract', () => {
  it('accepts a result with a kiosk id, a dealer id and a created flag', () => {
    expect(isKioskRegistration({ kioskId: 'k1', dealerId: 'd1', created: true })).toBe(true);
    expect(isKioskRegistration({ kioskId: 'k1', dealerId: 'd1', created: false })).toBe(true);
  });

  it('refuses anything else', () => {
    for (const bad of [null, 'k1', {}, { kioskId: '', dealerId: 'd1', created: true }, { kioskId: 'k1', dealerId: 'd1' }, { kioskId: 'k1', dealerId: 4, created: true }]) {
      expect(isKioskRegistration(bad)).toBe(false);
    }
  });
});
