/**
 * @file    use-register.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-008
 * @subtask ST-CUS01-008-FE-05
 * @contract API-AUTH-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the register action sends the form once (a double tap while the call is open sends no second call) and gives back
 * the registration handle and whether the number is already registered, or the error.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiError } from '@/lib/api-client';
import { RegisterAction, useRegister } from '@/features/auth/hooks/useRegister';

const REQ = { name: 'Amit Verma', mobile: '+919876543210', dealerToken: 'tok', language: 'en' as const, consent: { learningRecord: true as const, messages: true, improveLessons: false } };

describe('useRegister', () => {
  it('returns the registration handle', async () => {
    const register = vi.fn(async () => ({ registrationId: 'reg-1', alreadyRegistered: false }));
    await expect(new RegisterAction({ register }).submit(REQ)).resolves.toEqual({ kind: 'registered', registrationId: 'reg-1', alreadyRegistered: false });
    expect(register).toHaveBeenCalledWith(REQ);
  });

  it('returns the already-registered flag', async () => {
    await expect(new RegisterAction({ register: async () => ({ registrationId: 'reg-1', alreadyRegistered: true }) }).submit(REQ)).resolves.toMatchObject({ kind: 'registered', alreadyRegistered: true });
  });

  it('sends one call for a double tap and gives both taps the same answer', async () => {
    let release: (v: { registrationId: string; alreadyRegistered: boolean }) => void = () => undefined;
    const register = vi.fn(() => new Promise<{ registrationId: string; alreadyRegistered: boolean }>((r) => { release = r; }));
    const action = new RegisterAction({ register });
    const first = action.submit(REQ);
    const second = action.submit(REQ);
    release({ registrationId: 'reg-1', alreadyRegistered: false });
    expect(await first).toEqual(await second);
    expect(register).toHaveBeenCalledTimes(1);
  });

  it('allows a new call once the first one has its answer', async () => {
    const register = vi.fn(async () => ({ registrationId: 'reg-1', alreadyRegistered: false }));
    const action = new RegisterAction({ register });
    await action.submit(REQ);
    await action.submit(REQ);
    expect(register).toHaveBeenCalledTimes(2);
  });

  it('returns the error and does not throw', async () => {
    const error = new ApiError(422, 'VALIDATION_FAILED', 'Check.', [{ name: 'mobile', message: 'Bad.' }]);
    await expect(new RegisterAction({ register: async () => { throw error; } }).submit(REQ)).resolves.toEqual({ kind: 'failed', error });
    const other = await new RegisterAction({ register: async () => { throw new Error('boom'); } }).submit(REQ);
    expect(other.kind).toBe('failed');
  });

  it('is a hook that starts not busy', () => {
    const View = () => <i>{String(useRegister(new RegisterAction({ register: async () => ({ registrationId: 'r', alreadyRegistered: false }) })).busy)}</i>;
    expect(renderToStaticMarkup(<View />)).toBe('<i>false</i>');
  });
});
