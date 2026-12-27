/**
 * @file    use-verify-code.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-010
 * @subtask ST-CUS01-010-FE-05
 * @contract API-AUTH-03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the verify action sends the registration handle and the six digits once (a double tap sends one call) and returns
 * the state the service gave, or an error state when the call could not be made.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiError } from '@/lib/api-client';
import { VerifyAction, useVerifyCode } from '@/features/auth/hooks/useVerifyCode';
import type { VerifyResult } from '@/features/auth/services/sign-in.service';

const SIGNED: VerifyResult = { kind: 'signed-in', answer: { customerId: 'c', name: 'Amit', language: 'en', idleSeconds: 120 } };

describe('useVerifyCode', () => {
  it('sends the handle and the six digits and returns the state of the service', async () => {
    const verify = vi.fn(async () => SIGNED);
    await expect(new VerifyAction({ verify }).submit({ registrationId: 'reg-1', code: '482159' })).resolves.toEqual(SIGNED);
    expect(verify).toHaveBeenCalledWith({ registrationId: 'reg-1', code: '482159' });
  });

  it.each<VerifyResult>([{ kind: 'wrong', triesLeft: 3 }, { kind: 'expired' }, { kind: 'locked', retryAfterSeconds: 900 }])('returns the state %o as it is', async (state) => {
    await expect(new VerifyAction({ verify: async () => state }).submit({ registrationId: 'r', code: '111111' })).resolves.toEqual(state);
  });

  it('sends one call for a double tap and gives both taps the same answer', async () => {
    let release: (v: VerifyResult) => void = () => undefined;
    const verify = vi.fn(() => new Promise<VerifyResult>((r) => { release = r; }));
    const action = new VerifyAction({ verify });
    const a = action.submit({ registrationId: 'r', code: '482159' });
    const b = action.submit({ registrationId: 'r', code: '482159' });
    release(SIGNED);
    expect(await a).toEqual(await b);
    expect(verify).toHaveBeenCalledTimes(1);
  });

  it('allows the next try once the first has its answer', async () => {
    const verify = vi.fn(async () => ({ kind: 'wrong' }) as VerifyResult);
    const action = new VerifyAction({ verify });
    await action.submit({ registrationId: 'r', code: '111111' });
    await action.submit({ registrationId: 'r', code: '222222' });
    expect(verify).toHaveBeenCalledTimes(2);
  });

  it('returns an error state when the call cannot be made, without a message from the server', async () => {
    const r = await new VerifyAction({ verify: async () => { throw new ApiError(0, 'NETWORK_ERROR', 'secret trace'); } }).submit({ registrationId: 'r', code: '482159' });
    expect(r).toEqual({ kind: 'error' });
  });

  it('is a hook that starts not busy', () => {
    const View = () => <i>{String(useVerifyCode(new VerifyAction({ verify: async () => SIGNED })).busy)}</i>;
    expect(renderToStaticMarkup(<View />)).toBe('<i>false</i>');
  });
});
