/**
 * @file    profile-service.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-06
 * @contract API-AUTH-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the profile service saves the chosen language with a PATCH of API-AUTH-10 through the one HTTP client; only en and hi
 * are sent.
 */
import { ApiError } from '@/lib/api-client';
import { ProfileApi } from '@/features/auth/services/profile.service';

describe('ProfileApi', () => {
  it('sends PATCH /api/customer/v1/auth/profile/language with the language', async () => {
    const patch = vi.fn(async () => ({ language: 'hi' }));
    await expect(new ProfileApi({ patch }).saveLanguage('hi')).resolves.toBe('hi');
    expect(patch).toHaveBeenCalledWith('/api/customer/v1/auth/profile/language', { language: 'hi' }, 'saveLanguage');
  });

  it('sends nothing for a value that is not en or hi', async () => {
    const patch = vi.fn();
    for (const bad of ['fr', '', '<script>', null, 7]) await expect(new ProfileApi({ patch }).saveLanguage(bad as never)).rejects.toMatchObject({ code: 'VALIDATION_FAILED' });
    expect(patch).not.toHaveBeenCalled();
  });

  it('refuses an answer that is not a language', async () => {
    await expect(new ProfileApi({ patch: async () => ({ language: 'xx' }) as never }).saveLanguage('en')).rejects.toMatchObject({ code: 'UNEXPECTED_ANSWER' });
  });

  it('passes a server refusal on (for example no session)', async () => {
    const refusal = new ApiError(401, 'SESSION_EXPIRED', 'Please sign in.');
    await expect(new ProfileApi({ patch: async () => { throw refusal; } }).saveLanguage('en')).rejects.toBe(refusal);
  });
});
