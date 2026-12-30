/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useConsentNotice.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-009-FE-05
 * @story US-CUS01-009
 * @contract API-AUTH-08
 * @slice 9  @action new  @kind hook
 * @hf HF-CUS-03-consent.html  (states: main, hindi-text, full-text-failed-to-load)
 */

'use client';

import { useCallback } from 'react';
import { useQuery, type QueryClient } from '@tanstack/react-query';
import { readThroughCache } from '@/lib/query-client';
import { useQueryCache } from '@/lib/use-query-cache';
import { ConsentApi } from '@/features/auth/services/consent.service';
import type { ConsentNotice, Language } from '@/features/auth/types/auth.types';

export type ConsentNoticeState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly notice: ConsentNotice }
  | { readonly status: 'failed' };

/** The asking for the notice, apart from React so that a journey can be tested with a fake service. */
export class ConsentNoticeQuery {
  constructor(private readonly api: Pick<ConsentApi, 'notice'> = new ConsentApi()) {}

  /** useConsentNotice.query: calls ConsentApi.notice in the chosen language; returns loaded or failed (no server text is passed on). */
  async query(language: Language, dealerToken?: string): Promise<ConsentNoticeState> {
    try {
      return { status: 'loaded', notice: await this.api.notice(language, dealerToken) };
    } catch {
      return { status: 'failed' };
    }
  }
}

/**
 * Class RTM: ST-CUS01-009-FE-05 | US-CUS01-009 | API-AUTH-08 | criteria none of its own (platform controls apply)
 * @class useConsentNotice
 * In plain words: Loads the consent notice.
 * @dependencies ConsentApi.notice (ST-CUS01-009-FE-06)
 */
export function useConsentNotice(language: Language, query: ConsentNoticeQuery = new ConsentNoticeQuery(), dealerToken?: string): { state: ConsentNoticeState; reload: () => void } {
  const read = useQuery({ queryKey: ['auth', 'consent-notice', language, dealerToken ?? ''], queryFn: () => query.query(language, dealerToken) }, useQueryCache());
  // Try again and another language both show the loading line until the answer is there
  const state: ConsentNoticeState = read.data === undefined || read.isFetching ? { status: 'loading' } : read.data;
  const { refetch } = read;
  const reload = useCallback(() => void refetch(), [refetch]);
  return { state, reload };
}

/** The service of the full text panel. */
export function fullTextApi(): Pick<ConsentApi, 'notice'> {
  return new ConsentApi();
}

/** The full text, read on the tap through the query cache; a double tap shares one request. */
export function readFullText<T>(client: QueryClient, language: Language, read: () => Promise<T>): Promise<T> {
  return readThroughCache(client, ['auth', 'consent-full-text', language], read);
}
