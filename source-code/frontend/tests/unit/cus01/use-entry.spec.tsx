/**
 * @file    use-entry.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-04
 * @contract API-AUTH-09
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the welcome screen asks for its entry and gets one of five states: loading, resolved, dealer inactive, unavailable
 * (no or bad QR link) and error (the server could not be reached). A missing token asks nothing.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiError } from '@/lib/api-client';
import { EntryQuery, useEntry } from '@/features/auth/hooks/useEntry';
import type { EntryAnswer } from '@/features/auth/types/auth.types';

const ANSWER: EntryAnswer = { state: 'ACTIVE', language: 'en', tenant: { programmeName: 'Road Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] }, dealerName: 'Singh Motors' };

describe('useEntry', () => {
  it('resolves an active dealer', async () => {
    const resolve = vi.fn(async () => ANSWER);
    await expect(new EntryQuery({ resolve }).query({ dealerToken: 'tok', language: 'hi' })).resolves.toEqual({ status: 'resolved', answer: ANSWER });
    expect(resolve).toHaveBeenCalledWith({ dealerToken: 'tok', language: 'hi' });
  });

  it('answers inactive for a deactivated dealer and keeps the look', async () => {
    const inactive = { ...ANSWER, state: 'DEALER_INACTIVE' as const };
    await expect(new EntryQuery({ resolve: async () => inactive }).query({ dealerToken: 'tok' })).resolves.toEqual({ status: 'inactive', answer: inactive });
  });

  it('answers unavailable without any call when the QR link has no token', async () => {
    const resolve = vi.fn();
    for (const dealerToken of [undefined, '', '   ']) await expect(new EntryQuery({ resolve }).query({ dealerToken })).resolves.toEqual({ status: 'unavailable' });
    expect(resolve).not.toHaveBeenCalled();
  });

  it.each([[404, 'ENTRY_NOT_FOUND'], [400, 'INVALID_DEALER_TOKEN'], [422, 'VALIDATION_FAILED']])('answers unavailable for a refused QR link (%s %s)', async (status, code) => {
    const query = new EntryQuery({ resolve: async () => { throw new ApiError(status, code, 'No.'); } });
    await expect(query.query({ dealerToken: 'altered' })).resolves.toEqual({ status: 'unavailable' });
  });

  it('answers error when the server cannot be reached or fails', async () => {
    for (const e of [new ApiError(0, 'NETWORK_ERROR', 'Offline.'), new ApiError(503, 'UNEXPECTED_ANSWER', 'Down.'), new Error('boom')]) {
      await expect(new EntryQuery({ resolve: async () => { throw e; } }).query({ dealerToken: 'tok' })).resolves.toEqual({ status: 'error' });
    }
  });

  it('is a hook that starts in the loading state', () => {
    const View = () => <i>{useEntry({ dealerToken: 'tok' }, new EntryQuery({ resolve: async () => ANSWER })).status}</i>;
    expect(renderToStaticMarkup(<View />)).toBe('<i>loading</i>');
  });
});
