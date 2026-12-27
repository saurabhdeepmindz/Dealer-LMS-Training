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

import { useEffect, useRef, useSyncExternalStore } from 'react';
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
  private state: SessionState;
  private reading: Promise<void> | null = null;
  private readonly listeners = new Set<() => void>();

  constructor(private readonly p: SessionLoaderParts) {
    const s = p.stored();
    this.state = { status: 'loading', name: s?.name ?? '', language: s?.language ?? 'en', idleSeconds: positive(s?.idleSeconds, DEFAULT_IDLE_SECONDS), noticeSeconds: positive(s?.noticeSeconds, DEFAULT_NOTICE_SECONDS), deviceKind: s?.deviceKind ?? 'phone' };
  }

  snapshot = (): SessionState => this.state;

  subscribe = (fn: () => void): (() => void) => {
    this.listeners.add(fn);
    return () => { this.listeners.delete(fn); };
  };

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
    this.state = next;
    this.listeners.forEach((fn) => fn());
  }

  private async read(): Promise<void> {
    try {
      const s = await this.p.api.read();
      this.set({ status: 'ready', ...s });
    } catch (e) {
      if (e instanceof ApiError && (e.status === 401 || e.status === 404)) {
        this.p.expired.handle();
        this.set({ ...this.state, status: 'ended', name: '' });
        return;
      }
      this.set({ ...this.state, status: 'error' });
    }
  }
}

/**
 * Class RTM: ST-CUS02-008-FE-04 | US-CUS02-008 | API-AUTH-06 | criteria none of its own (platform controls apply)
 * @class useSession
 * In plain words: Loads or sends data for the screen and hands the result to the component. Others use it: Gives the customer name, language, idle and notice seconds; any screen that needs the session reads it here.
 * @dependencies SessionApi.read (ST-CUS02-007-FE-06); SessionExpiredHandler (ST-CUS02-007-FE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useSession(loader?: SessionLoader): SessionState & { refetch: () => Promise<void> } {
  const ref = useRef<SessionLoader | null>(null);
  ref.current ??= loader ?? new SessionLoader({ api: new SessionApi(), expired: { handle: handleSessionEnded }, stored: () => sessionStore.read() });
  const l = ref.current;
  const state = useSyncExternalStore(l.subscribe, l.snapshot, l.snapshot);
  useEffect(() => { void l.load(); }, [l]);
  return { ...state, refetch: () => l.refetch() };
}
