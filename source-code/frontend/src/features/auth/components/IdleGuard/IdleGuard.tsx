/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/(customer)/layout.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-008-FE-01
 * @story US-CUS02-008
 * @contract none
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-21-are-you-still-there.html  (states: main, counter-in-the-last-5-seconds-red, hindi-text)
 */
'use client';

import { useEffect, type ReactElement, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { IdleNotice } from '@/components/layout/IdleNotice';
import { ROUTES } from '@/constants/addressMap';
import { SessionExpiredHandler, browserNavigation, installSessionExpiredHandler } from '@/lib/session-expired-handler';
import type { LanguageStore } from '@/store/language.store';
import { DeviceDataCleaner } from '@/features/auth/utils/device-data-cleaner';
import { useIdleTimer, type IdleSnapshot } from '@/features/auth/hooks/useIdleTimer';

export interface IdleGuardViewProps {
  readonly idle: IdleSnapshot;
  readonly onStay: () => void;
  readonly onExit: () => void;
  readonly store?: LanguageStore;
  readonly children?: ReactNode;
}

/** The screen with the notice over it: while the notice shows, the screen under it is hidden from a screen reader. */
export function IdleGuardView({ idle, onStay, onExit, store, children }: IdleGuardViewProps): ReactElement {
  const showing = idle.phase === 'notice';
  return (
    <>
      <div style={{ display: 'contents' }} aria-hidden={showing ? 'true' : undefined}>{children}</div>
      {showing ? <IdleNotice remaining={idle.remaining} red={idle.red} onStay={onStay} onExit={onExit} store={store} /> : null}
    </>
  );
}

const browserGo = (path: string): void => {
  if (typeof window !== 'undefined') window.location.assign(path);
};

function Runner({ children }: { children: ReactNode }): ReactElement {
  const idle = useIdleTimer(browserGo);
  return <IdleGuardView idle={idle} onStay={idle.stillHere} onExit={idle.exitNow}>{children}</IdleGuardView>;
}

/**
 * Class RTM: ST-CUS02-008-FE-01 | US-CUS02-008 | none | criteria none of its own (platform controls apply)
 * @class IdleGuard
 * In plain words: Wraps every signed-in route: it installs the session-expired handler, runs the quiet-time count with the notice, and leaves the Session ended screen alone.
 * @dependencies IdleNotice (ST-CUS02-008-FE-02); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05); SessionExpiredHandler (ST-CUS02-007-FE-07)
 */
export function IdleGuard({ children }: { children?: ReactNode }): ReactElement {
  const path = usePathname();
  useEffect(() => {
    installSessionExpiredHandler(new SessionExpiredHandler({ cleaner: new DeviceDataCleaner(), ...browserNavigation() }));
    return () => installSessionExpiredHandler(null);
  }, []);
  if (path === ROUTES.ended) return <>{children}</>;
  return <Runner>{children}</Runner>;
}
