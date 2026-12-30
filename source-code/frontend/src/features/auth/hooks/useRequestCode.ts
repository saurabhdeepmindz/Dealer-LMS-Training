/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useRequestCode.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-008-FE-06
 * @story US-CUS01-008
 * @contract API-AUTH-02
 * @slice 8  @action new  @kind hook
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

'use client';

import { useState } from 'react';
import { useMutation, type QueryClient } from '@tanstack/react-query';
import { getQueryClient, sendThroughCache } from '@/lib/query-client';
import { useQueryCache } from '@/lib/use-query-cache';
import { ApiError } from '@/lib/api-client';
import { CodeRequestApi } from '@/features/auth/services/code-request.service';

export type CodeSendOutcome =
  | { readonly kind: 'sent'; readonly resendAfterSeconds: number; readonly maskedMobile: string }
  | { readonly kind: 'wait'; readonly retryAfterSeconds: number }
  | { readonly kind: 'send-failed' }
  | { readonly kind: 'error' };

/** Wait given when the server says "too many codes" without a time (the hourly limit). */
const DEFAULT_WAIT_SECONDS = 3600;

function waitSeconds(error: ApiError): number {
  const field = Number(error.fieldMessage('retryAfterSeconds'));
  if (Number.isFinite(field) && field > 0) return Math.ceil(field);
  return error.retryAfterSeconds ?? DEFAULT_WAIT_SECONDS;
}

function mapError(error: unknown): CodeSendOutcome {
  if (!(error instanceof ApiError)) return { kind: 'error' };
  if (error.status === 429) return { kind: 'wait', retryAfterSeconds: waitSeconds(error) };
  if (error.status === 0 || error.status === 502 || error.status === 503 || error.status === 504 || error.code === 'SMS_FAILED') return { kind: 'send-failed' };
  return { kind: 'error' };
}

/** The call of the running app: a save through the query cache, as a mutation. */
function sentThroughCache(client: QueryClient, api: Pick<CodeRequestApi, 'request'> = new CodeRequestApi()): Pick<CodeRequestApi, 'request'> {
  return { request: (registrationId) => sendThroughCache(client, ['auth', 'request'], () => api.request(registrationId)) };
}

/** The asking for a code, apart from React so that a journey can be tested with a fake service. */
export class CodeSendAction {
  private pending: Promise<CodeSendOutcome> | null = null;

  constructor(private readonly api: Pick<CodeRequestApi, 'request'> = sentThroughCache(getQueryClient())) {}

  /** useRequestCode.send: one call per action; 429 gives the wait message, a server or network failure gives the text-message-failed state. */
  send(registrationId: string): Promise<CodeSendOutcome> {
    this.pending ??= this.run(registrationId).finally(() => {
      this.pending = null;
    });
    return this.pending;
  }

  private async run(registrationId: string): Promise<CodeSendOutcome> {
    try {
      const answer = await this.api.request(registrationId);
      return { kind: 'sent', resendAfterSeconds: answer.resendAfterSeconds, maskedMobile: answer.maskedMobile };
    } catch (error) {
      return mapError(error);
    }
  }
}

/**
 * Class RTM: ST-CUS01-008-FE-06 | US-CUS01-008 | API-AUTH-02 | criteria none of its own (platform controls apply)
 * @class useRequestCode
 * In plain words: Asks for a one-time code; used by Send code and Resend code.
 * @dependencies CodeRequestApi.request (ST-CUS01-008-FE-08)
 */
export function useRequestCode(action: CodeSendAction = new CodeSendAction()): { send: (registrationId: string) => Promise<CodeSendOutcome>; busy: boolean } {
  const [kept] = useState(() => action);
  const call = useMutation({ mutationFn: (registrationId: string) => kept.send(registrationId) }, useQueryCache());
  return { send: call.mutateAsync, busy: call.isPending };
}
