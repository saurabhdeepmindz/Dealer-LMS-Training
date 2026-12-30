/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useSession.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-008-FE-04
 * @story US-CUS02-008
 * @contract API-AUTH-06
 * @slice 8  @action new  @kind hook
 * @hf HF-CUS-21-are-you-still-there.html  (states: main, counter-in-the-last-5-seconds-red, hindi-text)
 */
'use client';

import { useCallback, useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { createStore, type StoreApi } from 'zustand/vanilla';
import type { QueryClient } from '@tanstack/react-query';
import { readThroughCache } from '@/lib/query-client';
import { useQueryCache } from '@/lib/use-query-cache';
import { readsCurrent } from '@/lib/reads-current';
import { ApiError } from '@/lib/api-client';
import { handleSessionEnded } from '@/lib/session-expired-handler';
import { sessionStore, type DeviceKind, type SessionInfo } from '@/store/session.store';
import { SessionApi, type SessionSummary } from '@/features/auth/services/session.service';
import type { Language } from '@/features/auth/types/auth.types';

/** The times of a tenant that has set none (FR-012.1): 90 seconds of quiet, then a 20 second notice. */
export const DEFAULT_IDLE_SECONDS = 90;
export const DEFAULT_NOTICE_SECONDS = 20;

export interface SessionState {
  readonly status: 'loading' | 'ready' | 'error' | 'ended';
  readonly name: string;
  readonly language: Language;
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
  readonly deviceKind: DeviceKind;
}

export interface SessionLoaderParts {
  readonly api: { read(): Promise<SessionSummary> };
  /** Called when the session is gone (401 or 404): clears the device and opens Session ended. */
  readonly expired: { handle(): void };
  readonly stored: () => SessionInfo | undefined;
}

const positive = (v: number | undefined, fallback: number): number => (typeof v === 'number' && v > 0 ? v : fallback);

/** The read of the session apart from React: cached, can be read again, and sends a lost session to the expired handler. */
export class SessionLoader {
  /** What is known of the session, in a Zustand store of this loader. */
  readonly api: StoreApi<SessionState>;
  private reading: Promise<void> | null = null;

  constructor(private readonly p: SessionLoaderParts) {
    const s = p.stored();
    const start: SessionState = { status: 'loading', name: s?.name ?? '', language: s?.language ?? 'en', idleSeconds: positive(s?.idleSeconds, DEFAULT_IDLE_SECONDS), noticeSeconds: positive(s?.noticeSeconds, DEFAULT_NOTICE_SECONDS), deviceKind: s?.deviceKind ?? 'phone' };
    this.api = readsCurrent(createStore<SessionState>(() => start));
  }

  snapshot = (): SessionState => this.api.getState();

  subscribe = (fn: () => void): (() => void) => this.api.subscribe(() => fn());

  /** Reads API-AUTH-06 once; later calls get the same read. */
  load(): Promise<void> {
    this.reading ??= this.read();
    return this.reading;
  }

  /** Reads again (the server records the use of the customer who tapped I am still here). */
  refetch(): Promise<void> {
    this.reading = this.read();
    return this.reading;
  }

  private set(next: SessionState): void {
    this.api.setState(next, true);
  }

  private async read(): Promise<void> {
    try {
      const s = await this.p.api.read();
      this.set({ status: 'ready', ...s });
    } catch (e) {
      if (e instanceof ApiError && (e.status === 401 || e.status === 404)) {
        this.p.expired.handle();
        this.set({ ...this.snapshot(), status: 'ended', name: '' });
        return;
      }
      this.set({ ...this.snapshot(), status: 'error' });
    }
  }
}

/** The read of the session, sent through the query cache. */
function sessionCalls(client: QueryClient, api: Pick<SessionApi, 'read'> = new SessionApi()): Pick<SessionApi, 'read'> {
  return { read: () => readThroughCache(client, ['auth', 'session'], () => api.read()) };
}

/**
 * Class RTM: ST-CUS02-008-FE-04 | US-CUS02-008 | API-AUTH-06 | criteria none of its own (platform controls apply)
 * @class useSession
 * In plain words: Loads or sends data for the screen and hands the result to the component. Others use it: Gives the customer name, language, idle and notice seconds; any screen that needs the session reads it here.
 * @dependencies SessionApi.read (ST-CUS02-007-FE-06); SessionExpiredHandler (ST-CUS02-007-FE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useSession(loader?: SessionLoader): SessionState & { refetch: () => Promise<void> } {
  const client = useQueryCache();
  const [l] = useState(() => loader ?? new SessionLoader({ api: sessionCalls(client), expired: { handle: handleSessionEnded }, stored: () => sessionStore.read() }));
  const state = useStore(l.api);
  useEffect(() => { void l.load(); }, [l]);
  const refetch = useCallback(() => l.refetch(), [l]);
  return { ...state, refetch };
}
