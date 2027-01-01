/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useExitSession.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-007-FE-05
 * @story US-CUS02-007
 * @contract API-AUTH-05
 * @slice 7  @action new  @kind hook
 * @hf HF-CUS-20-menu.html  (states: main, hindi-labels, certificate-earned)
 */
'use client';

import { useCallback, useMemo, useState } from 'react';
import type { QueryClient } from '@tanstack/react-query';
import { useStore } from 'zustand';
import { createStore } from 'zustand/vanilla';
import { readsCurrent } from '@/lib/reads-current';
import { clearQueryCache, getQueryClient, sendThroughCache } from '@/lib/query-client';
import { ApiError } from '@/lib/api-client';
import { ConnectionStatus } from '@/lib/connection-status';
import { ROUTES } from '@/constants/addressMap';
import { appQueue } from '@/features/programme';
import { SessionApi } from '@/features/auth/services/session.service';
import { DeviceDataCleaner } from '@/features/auth/utils/device-data-cleaner';

export interface ExitParts {
  /** The offline answer queue; its flush saves the progress first. There is none where the device cannot store. */
  readonly queue?: { flush(): Promise<unknown> };
  readonly api: { end(): Promise<void> };
  readonly cleaner: { clear(): Promise<unknown> };
  readonly go: (path: string) => void;
  /** What was read for this customer. */
  readonly cache?: { clear(): void };
  readonly connection: { online(): boolean; onChange(listener: (online: boolean) => void): () => void };
}

/** The parts of the running app. Ending the session on the server is a save through the query cache. */
export function appExitParts(go: (path: string) => void, client: QueryClient = getQueryClient()): ExitParts {
  const session = new SessionApi();
  // @fix DEF-CUS-039: what waits on the device is sent before the session ends, also after a failed request
  const waiting = appQueue();
  return { queue: waiting ? { flush: () => waiting.retry() } : undefined, api: { end: () => sendThroughCache(client, ['auth', 'session', 'end'], () => session.end()) }, cleaner: new DeviceDataCleaner(), cache: { clear: () => clearQueryCache(client) }, go, connection: new ConnectionStatus() };
}

/** The work of exit apart from React: save, end once, clear and show Session ended; retry the end call when the connection returns. */
export class ExitSession {
  private running: Promise<void> | null = null;
  readonly api = readsCurrent(createStore<{ readonly busy: boolean }>(() => ({ busy: false })));

  constructor(private readonly p: ExitParts) {}

  /** ExitSession.exit: one run only; a second tap gets the same run (A04 AC-SEC-CUS-20-03). */
  exit(): Promise<void> {
    this.running ??= this.run();
    return this.running;
  }

  working(): boolean {
    return this.api.getState().busy;
  }

  subscribe = (listener: () => void): (() => void) => this.api.subscribe(() => listener());

  private set(busy: boolean): void {
    this.api.setState({ busy });
  }

  private async run(): Promise<void> {
    this.set(true);
    try {
      await this.p.queue?.flush().catch(() => undefined);
      if (await this.endOnce()) {
        // the name stays for the thank-you line; Session ended then clears the rest
        this.p.cache?.clear();
        this.p.go(ROUTES.ended);
        return;
      }
      await Promise.resolve(this.p.cleaner.clear()).catch(() => undefined);
      this.p.go(ROUTES.ended);
      this.retryWhenOnline();
    } finally {
      this.set(false);
    }
  }

  /** True when the server has the session ended (204, or 401 because it was ended already). */
  private async endOnce(): Promise<boolean> {
    try {
      await this.p.api.end();
      return true;
    } catch (e) {
      return e instanceof ApiError && e.status === 401;
    }
  }

  private retryWhenOnline(): void {
    const stop = this.p.connection.onChange((online) => {
      if (!online) return;
      void this.endOnce().then((ended) => { if (ended) stop(); });
    });
  }
}

/**
 * Class RTM: ST-CUS02-007-FE-05 | US-CUS02-007 | API-AUTH-05 | criteria AC-SEC-CUS-20-03
 * @class useExitSession
 * @owasp A04 AC-SEC-CUS-20-03
 * Control (A04): A double tap on Exit session sends one end call [New (front end: button disabled, one key per action)]
 * In plain words: Loads or sends data for the screen and hands the result to the component. Others use it: Exit from the menu, the notice or the counter: save, end, clear, show Session ended.
 * @dependencies OfflineAnswerQueue.flush (ST-CUS02-011-FE-01); SessionApi.end (ST-CUS02-007-FE-06); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useExitSession(go: (path: string) => void, parts?: ExitParts): { exit: () => Promise<void>; working: boolean } {
  const [x] = useState(() => new ExitSession(parts ?? appExitParts(go)));
  const busy = useStore(x.api, (s) => s.busy);
  const exit = useCallback(() => x.exit(), [x]);
  return useMemo(() => ({ exit, working: busy }), [exit, busy]);
}
