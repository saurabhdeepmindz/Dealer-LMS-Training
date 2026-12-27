/**
 * @file    use-request-code.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-008
 * @subtask ST-CUS01-008-FE-06
 * @contract API-AUTH-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: asking for a code gives one of four answers: sent (with the seconds before a resend and the masked number), wait
 * (too many codes: how long), send-failed (the text message could not be sent) or error; a double tap sends one call.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiError } from '@/lib/api-client';
import { CodeSendAction, useRequestCode } from '@/features/auth/hooks/useRequestCode';

const SENT = { resendAfterSeconds: 30, maskedMobile: '+91 98XXXX4821' };
const failing = (e: unknown) => new CodeSendAction({ request: async () => { throw e; } });

describe('useRequestCode', () => {
  it('returns the seconds before a resend and the masked number', async () => {
    const request = vi.fn(async () => SENT);
    await expect(new CodeSendAction({ request }).send('reg-1')).resolves.toEqual({ kind: 'sent', ...SENT });
    expect(request).toHaveBeenCalledWith('reg-1');
  });

  it('maps 429 to the wait message with the seconds from the field or the header', async () => {
    await expect(failing(new ApiError(429, 'CODE_RATE_LIMITED', 'Wait.', [{ name: 'retryAfterSeconds', message: '1800' }])).send('r')).resolves.toEqual({ kind: 'wait', retryAfterSeconds: 1800 });
    await expect(failing(new ApiError(429, 'CODE_RATE_LIMITED', 'Wait.', [], undefined, 600)).send('r')).resolves.toEqual({ kind: 'wait', retryAfterSeconds: 600 });
    await expect(failing(new ApiError(429, 'CODE_RATE_LIMITED', 'Wait.')).send('r')).resolves.toEqual({ kind: 'wait', retryAfterSeconds: 3600 });
  });

  it.each([[503, 'UNEXPECTED_ANSWER'], [502, 'SMS_FAILED'], [0, 'NETWORK_ERROR']])('maps %s %s to the text-message-failed state', async (status, code) => {
    await expect(failing(new ApiError(status, code, 'x')).send('r')).resolves.toEqual({ kind: 'send-failed' });
  });

  it('maps anything else to a plain error', async () => {
    await expect(failing(new ApiError(404, 'NOT_FOUND', 'x')).send('r')).resolves.toEqual({ kind: 'error' });
    await expect(failing(new Error('boom')).send('r')).resolves.toEqual({ kind: 'error' });
  });

  it('sends one call for a double tap', async () => {
    let release: (v: typeof SENT) => void = () => undefined;
    const request = vi.fn(() => new Promise<typeof SENT>((r) => { release = r; }));
    const action = new CodeSendAction({ request });
    const a = action.send('reg-1');
    const b = action.send('reg-1');
    release(SENT);
    expect(await a).toEqual(await b);
    expect(request).toHaveBeenCalledTimes(1);
  });

  it('is a hook that starts not busy', () => {
    const View = () => <i>{String(useRequestCode(new CodeSendAction({ request: async () => SENT })).busy)}</i>;
    expect(renderToStaticMarkup(<View />)).toBe('<i>false</i>');
  });
});
