/**
 * @file    query.provider.tsx
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: gives every screen the one cache of server data, and hands the Next.js router to the navigation file.
 */
'use client';

import { useEffect, useState, type ReactElement, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { QueryClientProvider } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import { setAppRouter } from '@/lib/navigation';

export function QueryProvider({ children }: { readonly children?: ReactNode }): ReactElement {
  const [client] = useState(getQueryClient);
  const router = useRouter();
  useEffect(() => {
    setAppRouter(router);
    return () => setAppRouter(null);
  }, [router]);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
