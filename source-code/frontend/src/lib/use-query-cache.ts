/**
 * @file    use-query-cache.ts
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: the cache a hook reads through: the one of the provider, and the tab's own cache where a part is drawn alone.
 */
'use client';

import { useContext } from 'react';
import { QueryClientContext, type QueryClient } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';

export function useQueryCache(): QueryClient {
  return useContext(QueryClientContext) ?? getQueryClient();
}
