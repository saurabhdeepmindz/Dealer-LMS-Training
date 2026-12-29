/**
 * @file    consent-service.spec.ts
 * @module  Frontend
 * @story   US-CUS01-009
 * @subtask ST-CUS01-009-FE-06
 * @contract API-AUTH-08, API-AUTH-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the consent service reads the notice with a GET of API-AUTH-08 in the chosen language and withdraws the optional
 * choices with a POST of API-AUTH-07 (the contract has a POST); the answer is checked before the screen uses it.
 */
import { ApiError } from '@/lib/api-client';
import { ConsentApi } from '@/features/auth/services/consent.service';

const NOTICE = {
  noticeVersion: 'v1',
  language: 'en',
  summary: 'We keep your lesson record.',
  choices: [
    { key: 'learningRecord', required: true, label: 'Learning record', text: 'Needed for the programme.' },
    { key: 'messages', required: false, label: 'Messages', text: 'Reminders by text.' },
    { key: 'improveLessons', required: false, label: 'Improve lessons', text: 'Use answers to improve.' },
  ],
  neverKept: 'We never keep your voice.',
  fullText: 'Full text of the notice.',
};

describe('ConsentApi.notice', () => {
  it('sends GET /api/customer/v1/auth/consent-notice with the language and the dealer token', async () => {
    const get = vi.fn(async () => NOTICE);
    await expect(new ConsentApi({ get, post: vi.fn() }).notice('en', 'signed.token')).resolves.toEqual(NOTICE);
    expect(get).toHaveBeenCalledWith('/api/customer/v1/auth/consent-notice', { language: 'en', dealerToken: 'signed.token' });
  });

  it('sends Hindi as hi and any other value as en', async () => {
    const get = vi.fn(async () => NOTICE);
    const api = new ConsentApi({ get, post: vi.fn() });
    await api.notice('hi', 't1');
    await api.notice('fr' as never, 't1');
    await api.notice('en', undefined);
    expect(get.mock.calls.map((c) => (c as unknown[])[1])).toEqual([{ language: 'hi', dealerToken: 't1' }, { language: 'en', dealerToken: 't1' }, { language: 'en', dealerToken: '' }]);
  });

  it.each([null, 'text', {}, { ...NOTICE, summary: 5 }, { ...NOTICE, choices: 'x' }, { ...NOTICE, fullText: undefined }])('refuses an answer that is not a notice (%o)', async (bad) => {
    await expect(new ConsentApi({ get: async () => bad as never, post: vi.fn() }).notice('en')).rejects.toMatchObject({ code: 'UNEXPECTED_ANSWER' });
  });

  it('drops a choice that has no key or no text and keeps the others', async () => {
    const data = { ...NOTICE, choices: [...NOTICE.choices, { key: 5, required: false, label: 'x', text: 'y' }, null] };
    const out = await new ConsentApi({ get: async () => data as never, post: vi.fn() }).notice('en');
    expect(out.choices.map((c) => c.key)).toEqual(['learningRecord', 'messages', 'improveLessons']);
  });

  it('removes hidden control and direction characters from the texts', async () => {
    const data = { ...NOTICE, summary: 'We\u202e keep\u0007 it' };
    const out = await new ConsentApi({ get: async () => data, post: vi.fn() }).notice('en');
    expect(out.summary).toBe('We keep it');
  });

  it('passes a server refusal on', async () => {
    const refusal = new ApiError(429, 'RATE_LIMITED', 'Slow down.');
    await expect(new ConsentApi({ get: async () => { throw refusal; }, post: vi.fn() }).notice('en')).rejects.toBe(refusal);
  });
});

describe('ConsentApi.withdraw', () => {
  it('sends POST /api/customer/v1/auth/consent/withdraw with the two booleans only', async () => {
    const post = vi.fn(async () => ({}));
    await new ConsentApi({ get: vi.fn(), post }).withdraw({ messages: false, improveLessons: true, learningRecord: false } as never);
    expect(post).toHaveBeenCalledWith('/api/customer/v1/auth/consent/withdraw', { messages: false, improveLessons: true }, 'withdrawConsent');
  });

  it('sends nothing for a value that is not a boolean', async () => {
    const post = vi.fn();
    await expect(new ConsentApi({ get: vi.fn(), post }).withdraw({ messages: 'no', improveLessons: true } as never)).rejects.toMatchObject({ code: 'VALIDATION_FAILED' });
    expect(post).not.toHaveBeenCalled();
  });
});
