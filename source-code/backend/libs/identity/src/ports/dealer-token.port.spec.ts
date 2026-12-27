/**
 * @file    dealer-token.port.spec.ts
 * @module  Identity
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the contract of the dealer token port is a shape: tenant, dealer, name, active flag and an optional kiosk id; anything else is not an answer.
 */
import { describe, expect, it } from 'vitest';
import { isDealerTokenAnswer } from './dealer-token.port.js';
import type { DealerTokenPort } from './dealer-token.port.js';

const good = { tenantId: 't1', dealerId: 'd1', dealerName: 'North Motors', dealerActive: true };

describe('DealerTokenPort contract', () => {
  it('accepts an answer with tenant, dealer, name and active flag, with or without a kiosk id', () => {
    expect(isDealerTokenAnswer(good)).toBe(true);
    expect(isDealerTokenAnswer({ ...good, kioskId: 'k1' })).toBe(true);
    expect(isDealerTokenAnswer({ ...good, dealerActive: false })).toBe(true);
  });

  it('refuses null, text, and an answer with a missing or wrongly typed field', () => {
    for (const bad of [null, undefined, 'x', 7, {}, { ...good, tenantId: '' }, { ...good, dealerId: 5 }, { ...good, dealerName: ' ' }, { ...good, dealerActive: 'yes' }, { ...good, kioskId: '' }]) {
      expect(isDealerTokenAnswer(bad)).toBe(false);
    }
  });

  it('a port is one verify call that answers an answer or null', async () => {
    const port: DealerTokenPort = { verify: async (t) => (t === 'ok' ? good : null) };
    expect(isDealerTokenAnswer(await port.verify('ok'))).toBe(true);
    expect(await port.verify('changed')).toBeNull();
  });
});
