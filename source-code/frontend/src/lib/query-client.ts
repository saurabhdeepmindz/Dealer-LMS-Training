/**
 * @file    query-client.ts
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 * @owasp   A07
 *
 * In plain words: the one cache of server data (TanStack Query). It is held in memory only and is never written to the device.
 * Nothing is retried or read again by itself, as before. Every end of a session empties it.
 */
import { QueryClient } from '@tanstack/react-query';

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      // 'always': a request is made when asked, also when the browser says it is offline, and then fails as before.
      queries: { retry: false, refetchOnWindowFocus: false, refetchOnReconnect: false, networkMode: 'always' },
      // A sent save is dropped as soon as it has answered: it holds what the customer typed.
      mutations: { retry: false, gcTime: 0, networkMode: 'always' },
    },
  });
}

let inBrowser: QueryClient | undefined;

/** The cache of the browser tab; on the server every draw gets its own, so no customer's data is shared. */
export function getQueryClient(): QueryClient {
  if (typeof window === 'undefined') return makeQueryClient();
  inBrowser ??= makeQueryClient();
  return inBrowser;
}

/** Stops what is being read and forgets every read and every sent save. A late answer then has nowhere to go. */
export function clearQueryCache(client: QueryClient = getQueryClient()): void {
  void client.cancelQueries();
  client.clear();
}

/** A save through the cache, as a TanStack Query mutation. What is sent stays in the closure and is not kept in the cache. */
export function sendThroughCache<T>(client: QueryClient, key: readonly string[], send: () => Promise<T>): Promise<T> {
  return client.getMutationCache().build<T, Error, void, unknown>(client, { mutationKey: key, mutationFn: send }).execute();
}

/** A read through the cache that always asks the server again; two callers at the same moment share one request. */
export function readThroughCache<T>(client: QueryClient, key: readonly unknown[], read: () => Promise<T>): Promise<T> {
  return client.fetchQuery({ queryKey: key, queryFn: read, staleTime: 0 });
}
