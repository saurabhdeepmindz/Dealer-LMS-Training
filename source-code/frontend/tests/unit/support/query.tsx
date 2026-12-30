/**
 * @file    query.tsx
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: what the specs of the screens use since the screens read through TanStack Query. One cache for the specs,
 * drawing inside it, and a read that a spec can run by hand before it draws (load, look, read again, forget).
 */
import type { ReactNode } from 'react';
import { renderToStaticMarkup as draw } from 'react-dom/server';
import { QueryClientProvider } from '@tanstack/react-query';
import { makeQueryClient } from '@/lib/query-client';
import { keyText } from '@/features/programme/hooks/programme.keys';
import { withSessionCheck, type ReadOptions } from '@/features/programme/hooks/useProgramme';
import { programmeQuery } from '@/features/programme/hooks/useProgramme';
import { progressQuery } from '@/features/programme/hooks/useProgress';
import { lessonQuery } from '@/features/programme/hooks/useLesson';
import { stageCompletionQuery } from '@/features/programme/hooks/useStageCompletion';
import { vehicleModelsQuery } from '@/features/programme/hooks/useVehicleModels';

export const cache = makeQueryClient();

export function renderToStaticMarkup(node: ReactNode): string {
  return draw(<QueryClientProvider client={cache}>{node}</QueryClientProvider>);
}

export type Snapshot<T> = { readonly status: 'loading' | 'ready' | 'error'; readonly data?: T; readonly error?: Error };
export type Loader<T> = ReadOptions<T> & {
  readonly key: string;
  load(): Promise<void>;
  reload(): Promise<void>;
  clear(): void;
  snapshot(): Snapshot<T>;
};

let made = 0;

/** A read of a screen that a spec runs by hand. Each has its own place in the cache, so specs do not see each other's data. */
export function loaderOf<T>(options: ReadOptions<T>): Loader<T> {
  made += 1;
  const queryKey = [...options.queryKey, `spec-${made}`];
  const own = { ...options, queryKey, gcTime: Infinity, placeholderData: undefined, retryOnMount: false } as ReadOptions<T>;
  const read = async (staleTime: number): Promise<void> => {
    await cache.fetchQuery({ queryKey, queryFn: own.queryFn as () => Promise<T>, staleTime, gcTime: Infinity }).then(() => undefined, () => undefined);
  };
  return {
    ...own,
    key: keyText(options.queryKey as readonly string[]),
    load: () => read(Infinity),
    reload: () => read(0),
    clear: () => cache.removeQueries({ queryKey }),
    snapshot: () => {
      const state = cache.getQueryState<T>(queryKey);
      if (!state || state.status === 'pending') return { status: 'loading' };
      if (state.status === 'success') return { status: 'ready', data: state.data };
      return { status: 'error', error: state.error as Error, ...(state.data !== undefined ? { data: state.data } : {}) };
    },
  };
}

export type ReadLoader<T> = Loader<T>;
/** `new ReadLoader(read, onLost, key)`: a read made from a plain function, with the check for a lost session. */
export const ReadLoader = function <T>(read: () => Promise<T>, onLost?: () => void, key = ''): Loader<T> {
  const made = loaderOf<T>({ queryKey: ['spec-read'], queryFn: withSessionCheck(read, onLost) });
  return { ...made, ...(key ? { key } : {}) };
} as unknown as new <T>(read: () => Promise<T>, onLost?: () => void, key?: string) => Loader<T>;

export const programmeLoader = (...args: Parameters<typeof programmeQuery>) => loaderOf(programmeQuery(...args));
export const progressLoader = (...args: Parameters<typeof progressQuery>) => loaderOf(progressQuery(...args));
export const lessonLoader = (...args: Parameters<typeof lessonQuery>) => loaderOf(lessonQuery(...args));
export const stageCompletionLoader = (...args: Parameters<typeof stageCompletionQuery>) => loaderOf(stageCompletionQuery(...args));
export const vehicleModelsLoader = (...args: Parameters<typeof vehicleModelsQuery>) => loaderOf(vehicleModelsQuery(...args));
