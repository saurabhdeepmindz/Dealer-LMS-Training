/**
 * @file    screen-data.tsx
 * @module  Frontend
 * @story   none
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Fake data and the page frame shared by the screen stories. The words are those of the mock-ups; no real person.
 * @hf      05-Customer
 */
import type { ReactElement, ReactNode } from 'react';
import { CustomerShell } from '@/components/layout/CustomerShell';

/** The tenant look of the mock-ups, as the entry answer gives it. */
export const LOOK = { programmeName: 'Suraksha Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] as const, theme: {} };
export const DEALER = 'Singh Motors, Jaipur';
export const SESSION = { read: () => ({ name: 'Amit', language: 'en' as const, deviceKind: 'phone' as const, idleSeconds: 3600, noticeSeconds: 20 }) };

/** Parameters every screen story uses: the shell is its own page column, and the tenant look is set before drawing. */
export const SCREEN = { bare: true, look: LOOK };
export const HINDI = { ...SCREEN, language: 'hi' };

export const noop = (): void => undefined;

export function Frame({ children, back, idle }: { readonly children: ReactNode; readonly back?: boolean; readonly idle?: ReactNode }): ReactElement {
  return (
    <CustomerShell backHref={back ? '#' : undefined} idleSlot={idle}>
      {children}
    </CustomerShell>
  );
}

let reads = 0;
/** A read of a screen that has its answer already, in its own place of the query cache. */
export function ready<T>(data: T) {
  reads += 1;
  return { queryKey: ['story', String(reads)], queryFn: async (): Promise<T> => data, initialData: data };
}
