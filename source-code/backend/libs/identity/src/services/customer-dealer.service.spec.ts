/**
 * @file    customer-dealer.service.spec.ts
 * @module  Identity
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-22
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: the dealer of a customer is read inside the tenant; an unknown customer gives nothing.
 */
import { describe, expect, it } from 'vitest';
import { CustomerDealerLookup } from './customer-dealer.service.js';

describe('CustomerDealerLookup.dealerOf (DEF-PLT-013)', () => {
  const lookup = new CustomerDealerLookup({ findById: async (tenantId: string, id: string) => (tenantId === 't1' && id === 'c1' ? ({ dealer_id: 'd1' } as never) : undefined) });

  it('gives the dealer of the customer of that tenant', async () => {
    expect(await lookup.dealerOf('t1', 'c1')).toBe('d1');
  });

  it('gives nothing for an unknown customer or another tenant', async () => {
    expect(await lookup.dealerOf('t1', 'c2')).toBeUndefined();
    expect(await lookup.dealerOf('t2', 'c1')).toBeUndefined();
  });
});
