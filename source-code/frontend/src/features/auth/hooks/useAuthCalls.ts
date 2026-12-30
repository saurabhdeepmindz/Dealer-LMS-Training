/**
 * @file    useAuthCalls.ts
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: the calls of the signed-in screens that are not a hook of their own, each sent through the query cache: the
 * progress line of the menu (the same read as Home) and the save of the language.
 */
import type { QueryClient } from '@tanstack/react-query';
import { readThroughCache, sendThroughCache } from '@/lib/query-client';
import { useQueryCache } from '@/lib/use-query-cache';
import { ProfileApi } from '@/features/auth/services/profile.service';
import { ProgressApi, programmeKeys } from '@/features/programme';

function profileCalls(client: QueryClient, api: Pick<ProfileApi, 'saveLanguage'> = new ProfileApi()): Pick<ProfileApi, 'saveLanguage'> {
  return { saveLanguage: (language) => sendThroughCache(client, ['auth', 'save-language'], () => api.saveLanguage(language)) };
}

function progressCalls(client: QueryClient, language: () => string, api: Pick<ProgressApi, 'read'> = new ProgressApi()): Pick<ProgressApi, 'read'> {
  return { read: () => readThroughCache(client, programmeKeys.progress(language()), () => api.read()) };
}

export interface AuthCalls {
  readonly profile: () => Pick<ProfileApi, 'saveLanguage'>;
  readonly progress: (language: () => string) => Pick<ProgressApi, 'read'>;
}

/** The calls of this screen's query cache; each is made when it is asked for. */
export function useAuthCalls(): AuthCalls {
  const client = useQueryCache();
  return { profile: () => profileCalls(client), progress: (language) => progressCalls(client, language) };
}
