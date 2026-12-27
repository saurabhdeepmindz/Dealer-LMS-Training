/**
 * @file    code-request-service.spec.ts
 * @module  Frontend
 * @story   US-CUS01-008
 * @subtask ST-CUS01-008-FE-08
 * @contract API-AUTH-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the code request service posts the registration handle to API-AUTH-02 and returns the seconds before a new code may
 * be asked for and the masked number.
 */
import { ApiError } from '@/lib/api-client';
import { CodeRequestApi } from '@/features/auth/services/code-request.service';

describe('CodeRequestApi', () => {
  it('posts the registration handle to /api/customer/v1/auth/code/request with the action name "requestCode"', async () => {
    const post = vi.fn(async () => ({ resendAfterSeconds: 30, maskedMobile: '+91 98XXXX4821' }));
    await new CodeRequestApi({ post }).request('reg-1');
    expect(post).toHaveBeenCalledWith('/api/customer/v1/auth/code/request', { registrationId: 'reg-1' }, 'requestCode');
  });

  it('returns the resend seconds and the masked number', async () => {
    await expect(new CodeRequestApi({ post: async () => ({ resendAfterSeconds: 30, maskedMobile: '+91 98XXXX4821' }) as never }).request('reg-1')).resolves.toEqual({ resendAfterSeconds: 30, maskedMobile: '+91 98XXXX4821' });
  });

  it('sends nothing for an empty handle', async () => {
    const post = vi.fn();
    await expect(new CodeRequestApi({ post }).request('')).rejects.toMatchObject({ code: 'VALIDATION_FAILED' });
    expect(post).not.toHaveBeenCalled();
  });

  it('refuses an answer of another shape', async () => {
    for (const bad of [null, {}, { resendAfterSeconds: 'x', maskedMobile: 'a' }, { resendAfterSeconds: 30 }, { resendAfterSeconds: -1, maskedMobile: 'a' }]) {
      await expect(new CodeRequestApi({ post: async () => bad as never }).request('reg-1')).rejects.toMatchObject({ code: 'UNEXPECTED_ANSWER' });
    }
  });

  it('passes a server refusal on (too many codes, text message not sent)', async () => {
    const refusal = new ApiError(429, 'CODE_RATE_LIMITED', 'Wait.', [{ name: 'retryAfterSeconds', message: '600' }]);
    await expect(new CodeRequestApi({ post: async () => { throw refusal; } }).request('reg-1')).rejects.toBe(refusal);
  });
});
