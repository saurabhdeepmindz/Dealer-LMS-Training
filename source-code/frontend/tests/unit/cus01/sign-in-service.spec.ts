/**
 * @file    sign-in-service.spec.ts
 * @module  Frontend
 * @story   US-CUS01-010
 * @subtask ST-CUS01-010-FE-07
 * @contract API-AUTH-03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the sign-in service posts the registration handle and the six digits to API-AUTH-03 through the one HTTP client and
 * turns the answer into a state: signed in, wrong (with the tries left), expired, locked (with the time) or rate-limited.
 */
import { ApiError } from '@/lib/api-client';
import { SignInApi } from '@/features/auth/services/sign-in.service';

const SIGNED = { customerId: 'c-1', name: 'Amit Verma', language: 'hi', idleSeconds: 120, noticeSeconds: 30, returning: false };
const failing = (e: unknown) => new SignInApi({ post: async () => { throw e; } }, () => Date.parse('2026-12-27T10:00:00Z'));

describe('SignInApi', () => {
  it('posts the handle and the six digits to /api/customer/v1/auth/code/verify with the action name "verifyCode"', async () => {
    const post = vi.fn(async () => SIGNED);
    await new SignInApi({ post }).verify({ registrationId: 'reg-1', code: '482159' });
    expect(post).toHaveBeenCalledWith('/api/customer/v1/auth/code/verify', { registrationId: 'reg-1', code: '482159' }, 'verifyCode');
  });

  it('returns the signed-in answer (the tokens are in cookies, never in the body)', async () => {
    const r = await new SignInApi({ post: async () => SIGNED as never }).verify({ registrationId: 'reg-1', code: '482159' });
    expect(r).toEqual({ kind: 'signed-in', answer: { customerId: 'c-1', name: 'Amit Verma', language: 'hi', idleSeconds: 120, noticeSeconds: 30, returning: false } });
  });

  it('maps CODE_WRONG to the wrong state with the tries left', async () => {
    const e = new ApiError(401, 'CODE_WRONG', 'x', [{ name: 'triesLeft', message: '3' }]);
    await expect(failing(e).verify({ registrationId: 'r', code: '111111' })).resolves.toEqual({ kind: 'wrong', triesLeft: 3 });
  });

  it('maps CODE_EXPIRED to the expired state', async () => {
    await expect(failing(new ApiError(410, 'CODE_EXPIRED', 'x')).verify({ registrationId: 'r', code: '111111' })).resolves.toEqual({ kind: 'expired' });
  });

  it('maps CODE_LOCKED to the locked state with the seconds left until the time the server gave', async () => {
    const e = new ApiError(423, 'CODE_LOCKED', 'x', [{ name: 'lockedUntil', message: '2026-12-27T10:14:52Z' }]);
    await expect(failing(e).verify({ registrationId: 'r', code: '111111' })).resolves.toEqual({ kind: 'locked', retryAfterSeconds: 892 });
  });

  it('gives the 15 minutes of the HF page when the server gives no time for a lock', async () => {
    await expect(failing(new ApiError(423, 'CODE_LOCKED', 'x')).verify({ registrationId: 'r', code: '111111' })).resolves.toEqual({ kind: 'locked', retryAfterSeconds: 900 });
  });

  it('maps CODE_RATE_LIMITED to the rate-limited state', async () => {
    const e = new ApiError(429, 'CODE_RATE_LIMITED', 'x', [{ name: 'retryAfterSeconds', message: '600' }]);
    await expect(failing(e).verify({ registrationId: 'r', code: '111111' })).resolves.toEqual({ kind: 'rate-limited', retryAfterSeconds: 600 });
  });

  it('passes any other error on (the screen shows its fixed failure text)', async () => {
    const e = new ApiError(503, 'UNEXPECTED_ANSWER', 'x');
    await expect(failing(e).verify({ registrationId: 'r', code: '111111' })).rejects.toBe(e);
  });

  it('sends nothing when the code is not six digits (names the field)', async () => {
    const post = vi.fn();
    await expect(new SignInApi({ post }).verify({ registrationId: 'r', code: '12ab' })).rejects.toMatchObject({ status: 422, code: 'VALIDATION_FAILED' });
    await expect(new SignInApi({ post }).verify({ registrationId: '', code: '123456' })).rejects.toMatchObject({ code: 'VALIDATION_FAILED' });
    expect(post).not.toHaveBeenCalled();
  });

  it('refuses a signed-in answer of another shape', async () => {
    for (const bad of [null, {}, { ...SIGNED, language: 'xx' }, { ...SIGNED, idleSeconds: 'x' }]) {
      await expect(new SignInApi({ post: async () => bad as never }).verify({ registrationId: 'r', code: '123456' })).rejects.toMatchObject({ code: 'UNEXPECTED_ANSWER' });
    }
  });
});
