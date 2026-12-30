/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/components/MenuPage/MenuPage.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-007-FE-02
 * @story US-CUS02-007
 * @contract API-AUTH-05, API-PRG-02
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-20-menu.html  (states: main, hindi-labels, certificate-earned)
 */
'use client';

import { useStore } from 'zustand';
import { createStore, type StoreApi } from 'zustand/vanilla';
import { readsCurrent } from '@/lib/reads-current';
import { useHydrating } from '@/lib/use-hydrating';
import { useEffect, useState, type ReactElement, type ReactNode } from 'react';
import { AssistantGreeting } from '@/components/shared/AssistantGreeting';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { chooseLanguage } from '@/components/layout/LanguageSwitch';
import { loadPage } from '@/lib/navigation';
import { ROUTES } from '@/constants/addressMap';
import { makeText, useLanguage, type TFunction } from '@/lib/use-text';
import { languageStore, type Language, type LanguageStore } from '@/store/language.store';
import { sessionStore, type SessionInfo } from '@/store/session.store';
import { MenuRow, type RowEnd } from '@/features/auth/components/MenuRow';
import type { ProfileApi } from '@/features/auth/services/profile.service';
import { useAuthCalls } from '@/features/auth/hooks/useAuthCalls';
import { useExitSession } from '@/features/auth/hooks/useExitSession';
import type { ProgressApi, ProgressView } from '@/features/programme';

export interface MenuParts {
  readonly progress: { read(): Promise<ProgressView> };
  readonly profile: { saveLanguage(language: Language): Promise<Language> };
  readonly session: { read(): SessionInfo | undefined };
  /** Saves, ends the session and opens Session ended (useExitSession). */
  readonly exit: () => Promise<void>;
}

/** What the progress row needs; no score, reward or name of a stage. */
export interface MenuProgress { readonly percent: number; readonly stagesStarted: number; readonly stagesTotal: number; readonly lessonsDone: number; readonly certificateEarned: boolean }
export type ProgressSlot = { readonly status: 'loading' } | { readonly status: 'error' } | { readonly status: 'ready'; readonly view: MenuProgress };
/** The first name only: a mobile number is never in the menu state. */
export interface MenuSnapshot { readonly firstName: string | undefined; readonly progress: ProgressSlot; readonly confirming: boolean; readonly working: boolean }

const first = (name: string | undefined): string | undefined => name?.trim().split(/\s+/)[0] || undefined;

/** The work of the menu apart from React: the progress read, the language save and the exit question. */
export class MenuController {
  /** The state of this screen, in a Zustand store of its own. */
  readonly api: StoreApi<MenuSnapshot>;

  constructor(private readonly p: MenuParts) {
    const start: MenuSnapshot = { firstName: first(p.session.read()?.name), progress: { status: 'loading' }, confirming: false, working: false };
    this.api = readsCurrent(createStore<MenuSnapshot>(() => start));
  }

  private get snap(): MenuSnapshot {
    return this.api.getState();
  }

  snapshot = (): MenuSnapshot => this.snap;

  subscribe = (fn: () => void): (() => void) => this.api.subscribe(() => fn());

  private set(patch: Partial<MenuSnapshot>): void {
    this.api.setState({ ...this.snap, ...patch }, true);
  }

  /** Reads the progress (API-PRG-02); a failure shows on the progress row only. */
  async load(): Promise<void> {
    try {
      const v = await this.p.progress.read();
      this.set({ progress: { status: 'ready', view: { percent: v.percent, stagesStarted: v.stagesStarted, stagesTotal: v.stagesTotal, lessonsDone: v.lessonsDone, certificateEarned: v.certificateEarned } } });
    } catch {
      this.set({ progress: { status: 'error' } });
    }
  }

  /** The screen is already in the new language; this keeps the choice in the profile and never undoes it. */
  async saveLanguage(language: Language): Promise<void> {
    try {
      await this.p.profile.saveLanguage(language);
    } catch {
      // the choice stays on this device
    }
  }

  openExit(): void { this.set({ confirming: true }); }
  stay(): void { if (!this.snap.working) this.set({ confirming: false }); }

  /** One exit only; a failed exit opens the question again. */
  async confirmExit(): Promise<void> {
    if (!this.snap.confirming || this.snap.working) return;
    this.set({ working: true });
    try {
      await this.p.exit();
    } catch {
      this.set({ working: false, confirming: true });
      return;
    }
    this.set({ working: false });
  }
}

function progressRow(t: TFunction, slot: ProgressSlot): { sub: string; end: RowEnd } {
  if (slot.status === 'loading') return { sub: t('menu.progress.loading'), end: { kind: 'none' } };
  if (slot.status === 'error') return { sub: t('menu.progress.error'), end: { kind: 'none' } };
  const v = slot.view;
  if (v.stagesStarted === 0 && v.lessonsDone === 0) return { sub: t('menu.progress.none'), end: { kind: 'arrow' } };
  const key = v.lessonsDone === 1 ? 'menu.progress.sub' : 'menu.progress.subMany';
  return { sub: t(key, { started: v.stagesStarted, total: v.stagesTotal, done: v.lessonsDone }), end: { kind: 'percent', value: v.percent } };
}

const LANG_ICON = 'm5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6';

export interface MenuViewProps {
  readonly snapshot: MenuSnapshot;
  readonly store?: LanguageStore;
  readonly onLanguage: (language: Language) => void;
  readonly onExitTap: () => void;
  readonly onStay: () => void;
  readonly onConfirm: () => void;
  /** The place of the Ask button (EPIC-CUS-04). */
  readonly askSlot?: ReactNode;
}

/** The picture of CUS-20: title, assistant line, the four rows and the exit question. */
export function MenuView({ snapshot, store = languageStore, onLanguage, onExitTap, onStay, onConfirm, askSlot }: MenuViewProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const row = progressRow(t, snapshot.progress);
  const earned = snapshot.progress.status === 'ready' && snapshot.progress.view.certificateEarned;
  const greeting = snapshot.firstName ? t('menu.assistant', { name: snapshot.firstName }) : t('menu.assistantNoName');
  return (
    <>
      <div className="cx-body withask">
        <h1 className="cx-title">{t('menu.title')}</h1>
        <AssistantGreeting variant="compact" text={greeting} />
        <div data-s="col g12">
          <div className="cb-menu-lang">
            <span className="l">
              <svg className="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={LANG_ICON} /></svg>
              <span>{t('menu.language')}</span>
            </span>
            <div className="cx-lang" role="group" aria-label={t('menu.language')}>
              {(['en', 'hi'] as const).map((l) => (
                <button key={l} type="button" className={l === language ? 'on' : undefined} data-l={l} aria-pressed={l === language} onClick={() => onLanguage(l)}>{t(l === 'en' ? 'menu.langEn' : 'menu.langHi')}</button>
              ))}
            </div>
          </div>
          <MenuRow icon="M12 20V10M18 20V4M6 20v-4" title={t('menu.progress.title')} sub={row.sub} href={ROUTES.home} end={row.end} />
          <MenuRow icon="M12 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15.5 13 17 22l-5-3-5 3 1.5-9" title={t('menu.cert.title')} sub={t(earned ? 'menu.cert.earned' : 'menu.cert.notYet')} href={ROUTES.certificate} end={{ kind: 'arrow' }} />
          <MenuRow icon="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" title={t('menu.exit.title')} sub={t('menu.exit.sub')} danger onPress={onExitTap} />
        </div>
      </div>
      <div className="cx-action ghost">{askSlot}</div>
      <ConfirmDialog
        open={snapshot.confirming}
        busy={snapshot.working}
        onConfirm={onConfirm}
        onCancel={onStay}
        text={{ title: t('menu.exit.confirmTitle'), body: t('menu.exit.confirmBody'), confirmLabel: t('menu.exit.confirm'), cancelLabel: t('menu.exit.stay'), closeLabel: t('menu.exit.close') }}
      />
    </>
  );
}

export interface MenuPageProps {
  readonly store?: LanguageStore;
  readonly controller?: MenuController;
  readonly go?: (path: string) => void;
  readonly askSlot?: ReactNode;
}

const browserGo = loadPage;

/**
 * Class RTM: ST-CUS02-007-FE-02 | US-CUS02-007 | API-AUTH-05, API-PRG-02 | criteria AC-SEC-CUS-20-04
 * @class MenuPage
 * @owasp A02 AC-SEC-CUS-20-04
 * Control (A02): The menu shows the name as text and never the mobile number [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * In plain words: Draws cx-asst compact, cx-note of the screen (CUS-20 Certificate earned; CUS-20 Hindi labels; CUS-20 Menu (main)). All text comes from UseText.
 * @dependencies LanguageSwitch.render (other epic or framework); ProfileApi.saveLanguage (other epic or framework); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); UseText.useText (other epic or framework); ConfirmDialog.render (ST-CUS02-007-FE-04); useExitSession.exit (ST-CUS02-007-FE-05); OfflineAnswerQueue.flush (ST-CUS02-011-FE-01); SessionApi.end (ST-CUS02-007-FE-06); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); IdempotencyKey.create (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function MenuPage({ store = languageStore, controller, go = browserGo, askSlot }: MenuPageProps): ReactElement {
  const exit = useExitSession(go);
  const calls = useAuthCalls();
  // exit.exit is the same function on every draw (useExitSession)
  const [c] = useState(() => controller ?? new MenuController({ progress: calls.progress(() => store.current()), profile: calls.profile(), session: sessionStore, exit: exit.exit }));
  const snapshot = useStore(c.api);
  // The name comes from the browser's storage, which the server does not have.
  const hydrating = useHydrating();
  useEffect(() => { void c.load(); }, [c]);
  return (
    <MenuView
      snapshot={hydrating ? { ...snapshot, firstName: undefined } : snapshot}
      store={store}
      askSlot={askSlot}
      onLanguage={(l) => chooseLanguage(store, l, (next) => void c.saveLanguage(next))}
      onExitTap={() => c.openExit()}
      onStay={() => c.stay()}
      onConfirm={() => void c.confirmExit()}
    />
  );
}
