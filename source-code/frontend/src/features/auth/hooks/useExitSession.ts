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

import { useMemo, useRef, useSyncExternalStore } from 'react';
import { ApiError } from '@/lib/api-client';
import { ConnectionStatus } from '@/lib/connection-status';
import { ROUTES } from '@/constants/addressMap';
import { SessionApi } from '@/features/auth/services/session.service';
import { DeviceDataCleaner } from '@/features/auth/utils/device-data-cleaner';

export interface ExitParts {
  /** The offline answer queue; its flush saves the progress first. Optional while the queue is not started on the device. */
  readonly queue?: { flush(): Promise<unknown> };
  readonly api: { end(): Promise<void> };
  readonly cleaner: { clear(): Promise<unknown> };
  readonly go: (path: string) => void;
  readonly connection: { online(): boolean; onChange(listener: (online: boolean) => void): () => void };
}

/** The work of exit apart from React: save, end once, clear and show Session ended; retry the end call when the connection returns. */
export class ExitSession {
  private running: Promise<void> | null = null;
  private busy = false;
  private readonly listeners = new Set<() => void>();

  constructor(private readonly p: ExitParts) {}

  /** ExitSession.exit: one run only; a second tap gets the same run (A04 AC-SEC-CUS-20-03). */
  exit(): Promise<void> {
    this.running ??= this.run();
    return this.running;
  }

  working(): boolean {
    return this.busy;
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };

  private set(busy: boolean): void {
    this.busy = busy;
    this.listeners.forEach((fn) => fn());
  }

  private async run(): Promise<void> {
    this.set(true);
    try {
      await this.p.queue?.flush().catch(() => undefined);
      if (await this.endOnce()) {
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
  const ref = useRef<ExitSession | null>(null);
  ref.current ??= new ExitSession(parts ?? { api: new SessionApi(), cleaner: new DeviceDataCleaner(), go, connection: new ConnectionStatus() });
  const x = ref.current;
  const working = useSyncExternalStore(x.subscribe, () => x.working(), () => false);
  return useMemo(() => ({ exit: () => x.exit(), working }), [x, working]);
}
