/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/components/layout/IdleNotice/IdleNotice.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-008-FE-02
 * @story US-CUS02-008
 * @contract API-AUTH-05
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-21-are-you-still-there.html  (states: main, counter-in-the-last-5-seconds-red, hindi-text)
 */
'use client';

import type { ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';

export interface IdleNoticeProps {
  /** Seconds left of the notice. */
  readonly remaining: number;
  /** True in the last 5 seconds: the counter is red. */
  readonly red: boolean;
  readonly onStay: () => void;
  readonly onExit: () => void;
  readonly store?: LanguageStore;
}

/** Seconds at which the counter is also read out to screen readers (open point P-11). */
const ANNOUNCE_AT: readonly number[] = [10, 5];
const shown = (n: number): number => (Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0);

/**
 * Class RTM: ST-CUS02-008-FE-02 | US-CUS02-008 | API-AUTH-05 | criteria none of its own (platform controls apply)
 * @class IdleNotice
 * In plain words: Draws cb-over, cb-ghost (dimmed copy of the screen); cb-scrim, cb-dlg (dialog); cb-count-n, cdn, red of the screen (CUS-21 Counter in the last 5 seconds red; CUS-21 Hindi text; CUS-21 Notice). All text comes from UseText. Others use it: The Are you still there? notice over the screen with a counter.
 * @dependencies UseText.useText (other epic or framework); useExitSession.exit (ST-CUS02-007-FE-05); useCountdown.tick (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function IdleNotice({ remaining, red, onStay, onExit, store = languageStore }: IdleNoticeProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const n = shown(remaining);
  return (
    <div className="cx-idle-cover">
      <div className="cb-over">
        <div className="cb-ghost" aria-hidden="true">
          <i style={{ height: 150, borderRadius: 16 }}></i>
          <i style={{ width: '80%' }}></i>
          <i style={{ width: '60%' }}></i>
          <i style={{ height: 52, borderRadius: 12 }}></i>
        </div>
        <div className="cb-scrim">
          <div className="cb-dlg" role="alertdialog" aria-modal="true" aria-label={t('idle.title')}>
            <h2>{t('idle.title')}</h2>
            <p>{t('idle.body')}</p>
            <div className={red ? 'cb-count-n red' : 'cb-count-n'}>
              <span className="cdn">{n}</span>
              <small>{t('idle.seconds')}</small>
            </div>
            {ANNOUNCE_AT.includes(n) ? <p className="sr-only" role="status">{t('idle.announce', { seconds: n })}</p> : null}
            <button type="button" className="cx-btn" onClick={onStay}>{t('idle.stay')}</button>
            <button type="button" className="cx-btn sec" onClick={onExit}>{t('idle.exit')}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
