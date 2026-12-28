/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-009-FE-02
 * @story US-CUS02-009
 * @contract none
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-22-session-ended.html  (states: main, kiosk-with-automatic-return, phone-with-a-come-back-any-time-line)
 */

/**
 * Class RTM: ST-CUS02-009-FE-02 | US-CUS02-009 | none | criteria none of its own (platform controls apply)
 * @class SessionEndedPage
 * In plain words: Draws cx-center, cb-big-i, cx-title lg, cx-sub; cb-bar (automatic return); cx-note, cx-ref of the screen (CUS-22 Kiosk with automatic return; CUS-22 Phone with a come back any time line; CUS-22 Session ended (main)). All text comes from UseText.
 * @dependencies useKioskReturn.start (ST-CUS02-009-FE-04); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); UseText.useText (other epic or framework); AddressMap.routes (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function SessionEndedPage(): unknown {

  /**
   * @story US-CUS02-009  @contract none  @subtask ST-CUS02-009-FE-02
   * In plain words: say Your session has ended and that nothing is kept on the screen; no name, number or result.
   * @dependencies useKioskReturn.start (ST-CUS02-009-FE-04); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); UseText.useText (other epic or framework); AddressMap.routes (other epic or framework)
   */
  function render(): void {
    // TODO: 1 Say Your session has ended and that nothing is kept on the screen; no name, number or
    //       result.
    // TODO: 2 Start again opens the welcome screen.
    // TODO: 3 Kiosk: returns to the welcome screen by itself after the return wait (tenant setting,
    //       default 10 seconds, TBD-CUS02-07) through useKioskReturn.start; phone: no automatic return and a
    //       line that the customer can come back any time.
    // TODO: 4 The page is marked not to be stored (no-store).
  }
}

<mark class="fix">// @fix DEF-CUS-008
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-009-FE-02
 * @story US-CUS02-009
 * @contract none
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-22-session-ended.html  (states: main, kiosk-with-automatic-return, phone-with-a-come-back-any-time-line)
 */
'use client';

import { useEffect, useRef, useState, type ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { ROUTES, routeWith } from '@/constants/addressMap';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { sessionStore, type DeviceKind, type SessionInfo } from '@/store/session.store';
import { DeviceDataCleaner } from '@/features/auth/utils/device-data-cleaner';
import { DEFAULT_RETURN_SECONDS, useKioskReturn, type KioskReturnState } from '@/features/auth/hooks/useKioskReturn';
import type { Scheduler } from '@/features/auth/hooks/useCountdown';

/** What the page keeps in memory for its own life: the first name and the kind of device, read before the device is cleared. */
export interface Opened {
  readonly name: string | undefined;
  readonly deviceKind: DeviceKind | undefined;
}

export interface EndedParts {
  readonly session: { read(): SessionInfo | undefined };
  readonly cleaner: { clear(): Promise<unknown> };
  /** When there is an offline queue its exit does the flush and then the clean-up. */
  readonly queue?: { clearOnExit(): Promise<unknown> };
  readonly go: (path: string) => void;
  /** Calls the function when the browser Back button is pressed; returns the function that stops it. */
  readonly listenBack?: (fn: () => void) => () => void;
}

/** The work of the page apart from React: read the session once, clean the device, guard the Back button. */
export class SessionEndedController {
  private opened: Promise<Opened> | null = null;

  constructor(private readonly p: EndedParts) {}

  /** Read the first name and the device kind, then clean the device (through the queue exit when there is a queue); runs once. */
  open(): Promise<Opened> {
    this.opened ??= this.run();
    return this.opened;
  }

  /** Back never shows a signed-in screen: the customer is taken to the welcome screen. */
  guardBack(): () => void {
    return this.p.listenBack?.(() => this.p.go(ROUTES.welcome)) ?? (() => undefined);
  }

  private async run(): Promise<Opened> {
    const info = this.p.session.read();
    const name = info?.name?.trim().split(/\s+/)[0] || undefined;
    try {
      await (this.p.queue ? this.p.queue.clearOnExit() : this.p.cleaner.clear());
    } catch {
      // the page still opens; the failure holds no detail of the customer
    }
    return { name, deviceKind: info?.deviceKind };
  }
}

export interface SessionEndedViewProps {
  readonly state: KioskReturnState;
  readonly name: string | undefined;
  readonly returnSeconds?: number;
  readonly store?: LanguageStore;
}

/** The picture of CUS-22 for the kiosk and the phone state. */
export function SessionEndedView({ state, name, returnSeconds = DEFAULT_RETURN_SECONDS, store = languageStore }: SessionEndedViewProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const percent = returnSeconds > 0 ? Math.max(0, Math.min(100, Math.round((state.remaining / returnSeconds) * 100))) : 0;
  return (
    <>
      <div className="cx-body">
        <div className="cx-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: '24px 0', textAlign: 'center' }}>
          <span className="cb-big-i">
<mark class="fix">// @fix DEF-CUS-008
<del>            <svg className="ic" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10" /></svg></del>
            <svg className="ic" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></svg>
</mark>
          </span>
          <h1 className="cx-title lg" style={{ margin: 0 }}>{t('states.ended.title')}</h1>
          <p className="cx-sub" style={{ maxWidth: 380 }}>
            <OutputEncoder text={name ? t('states.ended.thanks', { name }) : t('states.ended.thanksNoName')} />
          </p>
          {state.showBar ? (
            <>
              <div className="cb-bar" aria-hidden="true" style={{ width: '100%' }}><i style={{ width: `${percent}%` }}></i></div>
              <p className="cx-sub" style={{ fontSize: 15 }}>{t('states.ended.kioskReturn', { seconds: state.remaining })}</p>
            </>
          ) : null}
          {state.showComeBack ? <p className="cx-sub" style={{ fontSize: 15 }}>{t('states.ended.phoneLine')}</p> : null}
        </div>
      </div>
      <div className="cx-action">
        <a className="cx-btn" href={routeWith(ROUTES.welcome, { lang: language })}>{t('states.ended.startAgain')}</a>
      </div>
    </>
  );
}

function Body({ opened, returnSeconds, store, go, scheduler }: { opened: Opened; returnSeconds: number; store: LanguageStore; go: (p: string) => void; scheduler?: Scheduler }): ReactElement {
  const state = useKioskReturn({ deviceKind: opened.deviceKind, seconds: returnSeconds, go, scheduler });
  return <SessionEndedView state={state} name={opened.name} returnSeconds={returnSeconds} store={store} />;
}

export interface SessionEndedPageProps {
  /** Return wait of the tenant settings (default 10 seconds). */
  readonly returnSeconds?: number;
  readonly store?: LanguageStore;
  readonly controller?: SessionEndedController;
  readonly go?: (path: string) => void;
  readonly scheduler?: Scheduler;
  /** The offline queue of the app, when it has one. */
  readonly queue?: EndedParts['queue'];
}

const browserGo = (path: string): void => {
  if (typeof window !== 'undefined') window.location.assign(path);
};

/**
 * Class RTM: ST-CUS02-009-FE-02 | US-CUS02-009 | none | criteria none of its own (platform controls apply)
 * @class SessionEndedPage
 * In plain words: Draws cx-center, cb-big-i, cx-title lg, cx-sub; cb-bar (automatic return); cx-note, cx-ref of the screen (CUS-22). All text comes from UseText.
 * @dependencies useKioskReturn.start (ST-CUS02-009-FE-04); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); UseText.useText (other epic or framework); AddressMap.routes (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function SessionEndedPage({ returnSeconds = DEFAULT_RETURN_SECONDS, store = languageStore, controller, go = browserGo, scheduler, queue }: SessionEndedPageProps): ReactElement {
  const ref = useRef<SessionEndedController | null>(null);
  ref.current ??= controller ?? new SessionEndedController({
    session: sessionStore,
    cleaner: new DeviceDataCleaner(),
    queue,
    go,
    listenBack: (fn) => {
      window.addEventListener('popstate', fn);
      return () => window.removeEventListener('popstate', fn);
    },
  });
  const c = ref.current;
  const [opened, setOpened] = useState<Opened | null>(null);
  useEffect(() => {
    let live = true;
    void c.open().then((o) => live && setOpened(o));
    const stop = c.guardBack();
    return () => {
      live = false;
      stop();
    };
  }, [c]);
  if (!opened) return <div className="cx-body" aria-busy="true" />;
  return <Body opened={opened} returnSeconds={returnSeconds} store={store} go={go} scheduler={scheduler} />;
}

</mark>
