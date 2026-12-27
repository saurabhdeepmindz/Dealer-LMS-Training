/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useEntry.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-04
 * @story US-CUS01-007
 * @contract API-AUTH-09
 * @slice 7  @action new  @kind hook
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

'use client';

import { useEffect, useState } from 'react';
import { ApiError } from '@/lib/api-client';
import { EntryApi } from '@/features/auth/services/entry.service';
import type { EntryAnswer } from '@/features/auth/types/auth.types';

export type EntryStatus =
  | { readonly status: 'loading' }
  | { readonly status: 'resolved'; readonly answer: EntryAnswer }
  | { readonly status: 'inactive'; readonly answer: EntryAnswer }
  | { readonly status: 'unavailable' }
  | { readonly status: 'error' };

const REFUSED = new Set(['ENTRY_NOT_FOUND', 'INVALID_DEALER_TOKEN', 'VALIDATION_FAILED']);

/** The asking of the entry, apart from React so that a journey can be tested with a fake service. */
export class EntryQuery {
  constructor(private readonly api: Pick<EntryApi, 'resolve'> = new EntryApi()) {}

  /** useEntry.query: calls EntryApi.resolve; returns resolved, inactive, unavailable (no or refused QR link) or error. */
  async query(params: { dealerToken?: string; language?: string }): Promise<EntryStatus> {
    const token = params.dealerToken?.trim();
    if (!token) return { status: 'unavailable' };
    try {
      const answer = await this.api.resolve({ dealerToken: token, language: params.language });
      return answer.state === 'ACTIVE' ? { status: 'resolved', answer } : { status: 'inactive', answer };
    } catch (e) {
      return e instanceof ApiError && REFUSED.has(e.code) ? { status: 'unavailable' } : { status: 'error' };
    }
  }
}

/**
 * Class RTM: ST-CUS01-007-FE-04 | US-CUS01-007 | API-AUTH-09 | criteria none of its own (platform controls apply)
 * @class useEntry
 * In plain words: Loads the welcome entry for the screen.
 * @dependencies EntryApi.resolve (ST-CUS01-007-FE-05)
 */
export function useEntry(params: { dealerToken?: string; language?: string }, query: EntryQuery = new EntryQuery()): EntryStatus {
  const [state, setState] = useState<EntryStatus>({ status: 'loading' });
  useEffect(() => {
    let live = true;
    void query.query(params).then((next) => live && setState(next));
    return () => {
      live = false;
    };
    // the query runs once for the token and language of the address
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.dealerToken, params.language]);
  return state;
}
