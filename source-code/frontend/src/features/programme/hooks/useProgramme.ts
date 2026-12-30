/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useProgramme.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-08
 * @story US-CUS03-008
 * @contract API-PRG-01
 * @slice 8  @action new  @kind hook
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
'use client';

import { keepPreviousData, useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { ApiError } from '@/lib/api-client';
import { handleSessionEnded } from '@/lib/session-expired-handler';
import { useQueryCache } from '@/lib/use-query-cache';
import { programmeKeys } from '@/features/programme/hooks/programme.keys';
import { ProgrammeClient } from '@/features/programme/services/programme.service';
import type { Programme } from '@/features/programme/types/programme.types';

/** What a screen asks TanStack Query to read: the key, the read and how long it may be kept. */
export type ReadOptions<T> = UseQueryOptions<T, Error, T, readonly unknown[]>;

export interface Read<T> {
  readonly status: 'loading' | 'ready' | 'error';
  readonly data: T | undefined;
  readonly error: Error | undefined;
  readonly reload: () => Promise<void>;
}

/** A read that finds the session gone (401 or 404) goes to the session-expired handler. */
export function withSessionCheck<T>(read: () => Promise<T>, onLost: () => void = handleSessionEnded): () => Promise<T> {
  return async () => {
    try {
      return await read();
    } catch (e) {
      if (e instanceof ApiError && (e.status === 401 || e.status === 404)) onLost();
      throw e;
    }
  };
}

/** One server read of a screen through the query cache. */
export function useRead<T>(options: ReadOptions<T>): Read<T> {
  const result = useQuery(options, useQueryCache());
  const status = result.isError ? 'error' : result.data === undefined ? 'loading' : 'ready';
  return { status, data: result.data, error: result.error ?? undefined, reload: async () => { await result.refetch(); } };
}

/** The read of API-PRG-01; the client keeps the tag of the list (a 304 keeps it). The language is part of the key: names may come in it. */
export function programmeQuery(client: Pick<ProgrammeClient, 'getProgramme'> = new ProgrammeClient(), onLost?: () => void, language?: string): ReadOptions<Programme> {
  return { queryKey: programmeKeys.programme(language), queryFn: withSessionCheck(() => client.getProgramme(), onLost), placeholderData: keepPreviousData };
}

export interface ProgrammeRead {
  readonly status: Read<Programme>['status'];
  readonly programme: Programme | undefined;
  readonly error: Error | undefined;
  readonly reload: () => Promise<void>;
}

/**
 * Class RTM: ST-CUS03-008-FE-08 | US-CUS03-008 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class useProgramme
 * In plain words: Loads or sends data for the screen and hands the result to the component. It reads the stage list through ProgrammeClient with the key from programmeKeys and
 * gives the data, the loading state and the error; a 401 goes to the session-expired handler; what may be kept is in the query cache until the session ends.
 * @dependencies ProgrammeClient.getProgramme (ST-CUS03-008-FE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useProgramme(options?: ReadOptions<Programme>, language?: string): ProgrammeRead {
  const read = useRead(options ?? programmeQuery(undefined, undefined, language));
  return { status: read.status, programme: read.data, error: read.error, reload: read.reload };
}
