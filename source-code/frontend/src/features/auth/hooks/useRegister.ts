/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useRegister.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-008-FE-05
 * @story US-CUS01-008
 * @contract API-AUTH-01
 * @slice 8  @action new  @kind hook
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

'use client';

import { useCallback, useRef, useState } from 'react';
import { RegistrationApi, type RegisterRequest } from '@/features/auth/services/registration.service';

export type RegisterOutcome =
  | { readonly kind: 'registered'; readonly registrationId: string; readonly alreadyRegistered: boolean }
  | { readonly kind: 'failed'; readonly error: unknown };

/** The registering of the form, apart from React so that a journey can be tested with a fake service. */
export class RegisterAction {
  private pending: Promise<RegisterOutcome> | null = null;

  constructor(private readonly api: Pick<RegistrationApi, 'register'> = new RegistrationApi()) {}

  /** useRegister.submit: one call per action; a second tap while the call is open gets the same answer and sends nothing. */
  submit(request: RegisterRequest): Promise<RegisterOutcome> {
    this.pending ??= this.run(request).finally(() => {
      this.pending = null;
    });
    return this.pending;
  }

  private async run(request: RegisterRequest): Promise<RegisterOutcome> {
    try {
      const answer = await this.api.register(request);
      return { kind: 'registered', registrationId: answer.registrationId, alreadyRegistered: answer.alreadyRegistered };
    } catch (error) {
      return { kind: 'failed', error };
    }
  }
}

/**
 * Class RTM: ST-CUS01-008-FE-05 | US-CUS01-008 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class useRegister
 * In plain words: Sends the registration.
 * @dependencies RegistrationApi.register (ST-CUS01-008-FE-07)
 */
export function useRegister(action: RegisterAction = new RegisterAction()): { submit: (request: RegisterRequest) => Promise<RegisterOutcome>; busy: boolean } {
  const [busy, setBusy] = useState(false);
  const kept = useRef(action);
  const submit = useCallback(async (request: RegisterRequest) => {
    setBusy(true);
    try {
      return await kept.current.submit(request);
    } finally {
      setBusy(false);
    }
  }, []);
  return { submit, busy };
}
