/**
 * @file    entry-service.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-05
 * @contract API-AUTH-09
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the entry service asks API-AUTH-09 through the one HTTP client with the dealer token and the language, and returns
 * the state, the look of the tenant and the dealer name; an answer of another shape is refused.
 */
import { ApiError } from '@/lib/api-client';
import { EntryApi } from '@/features/auth/services/entry.service';

const DATA = { state: 'ACTIVE', language: 'hi', tenant: { programmeName: 'Road Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] }, dealer: { name: 'Singh Motors, Jaipur' } };

describe('EntryApi', () => {
  it('asks GET /api/customer/v1/auth/entry with the dealer token and the language', async () => {
    const get = vi.fn(async () => DATA);
    await new EntryApi({ get }).resolve({ dealerToken: 'tok.en', language: 'hi' });
    expect(get).toHaveBeenCalledWith('/api/customer/v1/auth/entry', { dealerToken: 'tok.en', language: 'hi' });
  });

  it('leaves the language out of the call when none is chosen', async () => {
    const get = vi.fn(async () => DATA);
    await new EntryApi({ get }).resolve({ dealerToken: 'tok' });
    expect(get).toHaveBeenCalledWith('/api/customer/v1/auth/entry', { dealerToken: 'tok' });
  });

  it('returns the state, the language, the look and the dealer name', async () => {
    const answer = await new EntryApi({ get: async () => DATA as never }).resolve({ dealerToken: 't' });
    expect(answer).toMatchObject({ state: 'ACTIVE', language: 'hi', dealerName: 'Singh Motors, Jaipur' });
    expect(answer.tenant).toMatchObject({ programmeName: 'Road Mitra', assistantName: 'Mitra', languages: ['en', 'hi'] });
  });

  it('returns the dealer-inactive state as an answer', async () => {
    const answer = await new EntryApi({ get: async () => ({ ...DATA, state: 'DEALER_INACTIVE' }) as never }).resolve({ dealerToken: 't' });
    expect(answer.state).toBe('DEALER_INACTIVE');
  });

  it('refuses an answer with an unknown state or no dealer', async () => {
    for (const bad of [{ ...DATA, state: 'MAYBE' }, { ...DATA, dealer: undefined }, null, 'text']) {
      await expect(new EntryApi({ get: async () => bad as never }).resolve({ dealerToken: 't' })).rejects.toMatchObject({ code: 'UNEXPECTED_ANSWER' });
    }
  });

  it('passes a server refusal on as it is', async () => {
    const refusal = new ApiError(404, 'ENTRY_NOT_FOUND', 'Not found.');
    await expect(new EntryApi({ get: async () => { throw refusal; } }).resolve({ dealerToken: 't' })).rejects.toBe(refusal);
  });

  it('cleans the dealer name of control characters and falls back to English for an unknown language', async () => {
    const answer = await new EntryApi({ get: async () => ({ ...DATA, language: 'fr', dealer: { name: 'Singh\u0000 Motors\u202E' } }) as never }).resolve({ dealerToken: 't' });
    expect(answer.language).toBe('en');
    expect(answer.dealerName).toBe('Singh Motors');
  });
});
