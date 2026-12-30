/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useVerifyCode.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-010-FE-05
 * @story US-CUS01-010
 * @contract API-AUTH-03
 * @slice 10  @action new  @kind hook
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

'use client';

import { useState } from 'react';
import { useMutation, type QueryClient } from '@tanstack/react-query';
import { getQueryClient, sendThroughCache } from '@/lib/query-client';
import { useQueryCache } from '@/lib/use-query-cache';
import { SignInApi, type VerifyResult } from '@/features/auth/services/sign-in.service';

export type VerifyOutcome = VerifyResult | { readonly kind: 'error' };

/** The call of the running app: a save through the query cache, as a mutation. */
function sentThroughCache(client: QueryClient, api: Pick<SignInApi, 'verify'> = new SignInApi()): Pick<SignInApi, 'verify'> {
  return { verify: (input) => sendThroughCache(client, ['auth', 'verify'], () => api.verify(input)) };
}

/** The checking of the code, apart from React so that a journey can be tested with a fake service. */
export class VerifyAction {
  private pending: Promise<VerifyOutcome> | null = null;

  constructor(private readonly api: Pick<SignInApi, 'verify'> = sentThroughCache(getQueryClient())) {}

  /** useVerifyCode.submit: one call per action (one Idempotency-Key); a double tap gets the same answer and sends nothing more. */
  submit(input: { registrationId: string; code: string }): Promise<VerifyOutcome> {
    this.pending ??= this.run(input).finally(() => {
      this.pending = null;
    });
    return this.pending;
  }

  private async run(input: { registrationId: string; code: string }): Promise<VerifyOutcome> {
    try {
      return await this.api.verify(input);
    } catch {
      return { kind: 'error' };
    }
  }
}

/**
 * Class RTM: ST-CUS01-010-FE-05 | US-CUS01-010 | API-AUTH-03 | criteria none of its own (platform controls apply)
 * @class useVerifyCode
 * In plain words: Sends the code.
 * @dependencies SignInApi.verify (ST-CUS01-010-FE-07)
 */
export function useVerifyCode(action: VerifyAction = new VerifyAction()): { submit: (input: { registrationId: string; code: string }) => Promise<VerifyOutcome>; busy: boolean } {
  const [kept] = useState(() => action);
  const call = useMutation({ mutationFn: (input: { registrationId: string; code: string }) => kept.submit(input) }, useQueryCache());
  return { submit: call.mutateAsync, busy: call.isPending };
}
