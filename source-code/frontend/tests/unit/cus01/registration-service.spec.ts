/**
 * @file    registration-service.spec.ts
 * @module  Frontend
 * @story   US-CUS01-008
 * @subtask ST-CUS01-008-FE-07
 * @contract API-AUTH-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the registration service posts the name, the number, the language, the consent choices and the dealer token to
 * API-AUTH-01 through the one HTTP client and returns the registration handle and the already-registered flag.
 */
import { ApiError } from '@/lib/api-client';
import { RegistrationApi } from '@/features/auth/services/registration.service';

const INPUT = { name: 'Amit Verma', mobile: '+919876543210', dealerToken: 'tok.en', language: 'hi' as const, consent: { learningRecord: true as const, messages: true, improveLessons: false } };

describe('RegistrationApi', () => {
  it('posts to /api/customer/v1/auth/register with every field of the contract and the action name "register"', async () => {
    const post = vi.fn(async () => ({ registrationId: 'reg-1', alreadyRegistered: false }));
    await new RegistrationApi({ post }).register(INPUT);
    expect(post).toHaveBeenCalledWith('/api/customer/v1/auth/register', { name: 'Amit Verma', mobile: '+919876543210', dealerToken: 'tok.en', language: 'hi', consent: { learningRecord: true, messages: true, improveLessons: false } }, 'register');
  });

  it('returns the registration handle and the already-registered flag', async () => {
    await expect(new RegistrationApi({ post: async () => ({ registrationId: 'reg-1', alreadyRegistered: true }) as never }).register(INPUT)).resolves.toEqual({ registrationId: 'reg-1', alreadyRegistered: true });
  });

  it('always sends the learning record as true, whatever the caller says', async () => {
    const post = vi.fn(async () => ({ registrationId: 'r', alreadyRegistered: false }));
    await new RegistrationApi({ post }).register({ ...INPUT, consent: { learningRecord: false as never, messages: false, improveLessons: false } });
    expect((post.mock.calls[0] as unknown[])[1]).toMatchObject({ consent: { learningRecord: true } });
  });

  it('refuses an answer without a registration handle', async () => {
    for (const bad of [null, {}, { registrationId: '' }, { registrationId: 5 }]) {
      await expect(new RegistrationApi({ post: async () => bad as never }).register(INPUT)).rejects.toMatchObject({ code: 'UNEXPECTED_ANSWER' });
    }
  });

  it('passes a server refusal on as it is', async () => {
    const refusal = new ApiError(422, 'VALIDATION_FAILED', 'Check the fields.', [{ name: 'mobile', message: 'Bad.' }]);
    await expect(new RegistrationApi({ post: async () => { throw refusal; } }).register(INPUT)).rejects.toBe(refusal);
  });
});
