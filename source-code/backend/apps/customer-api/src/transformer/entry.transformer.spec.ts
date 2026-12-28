/**
 * @file    entry.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.
 */
import { describe, expect, it } from 'vitest';
import type { EntryResult } from '@libs/identity';
import { EntryTransformer } from './entry.transformer.js';

const result: EntryResult = {
  state: 'ACTIVE', tenantId: 't-internal-1', dealerName: 'North Motors', language: 'en',
  look: { programmeName: 'Safe Rider', logo: 'logo.png', assistantName: 'Asha', assistantLabel: 'Your guide', languages: ['en', 'hi'] },
};

describe('EntryTransformer.toResponse', () => {
  it('answers the state, the language, the look of the tenant and the dealer name', () => {
    expect(new EntryTransformer().toResponse(result)).toEqual({
      data: {
        state: 'ACTIVE', language: 'en',
        tenant: { programmeName: 'Safe Rider', logo: 'logo.png', assistantName: 'Asha', assistantLabel: 'Your guide', languages: ['en', 'hi'] },
        dealer: { name: 'North Motors' },
      },
    });
  });

  it('answers the legal name of the owner of the programme when the tenant gives one (DEF-CUS-025)', () => {
    const data = new EntryTransformer().toResponse({ state: 'ACTIVE', language: 'en', dealerName: 'D', look: { programmeName: 'P', logo: 'l', assistantName: 'A', assistantLabel: 'L', languages: ['en'], ownerName: 'Ride Safe Motors Limited' } } as never).data;
    expect(data.tenant).toMatchObject({ ownerName: 'Ride Safe Motors Limited' });
  });

  it('keeps the tenant id inside: it is not in the answer', () => {
    expect(JSON.stringify(new EntryTransformer().toResponse(result))).not.toContain('t-internal-1');
  });

  it('never lets a secret or personal field through, even when the input carries one', () => {
    const dirty = { ...result, look: { ...result.look, token: 'secret-token-value', password: 'pw', mobileNumber: '9876543210', apiKey: 'k' } } as unknown as EntryResult;
    const text = JSON.stringify(new EntryTransformer().toResponse(dirty));
    expect(text).not.toMatch(/secret-token-value|"password"|9876543210|apiKey|"token"/);
  });

  it('carries the state DEALER_INACTIVE as it is', () => {
    expect(new EntryTransformer().toResponse({ ...result, state: 'DEALER_INACTIVE' }).data.state).toBe('DEALER_INACTIVE');
  });
});
