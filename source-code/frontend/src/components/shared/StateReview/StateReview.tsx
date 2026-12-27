/**
 * @file    StateReview.tsx
 * @module  Frontend
 * @story   US-CUS02-010
 * @subtask ST-CUS02-010-FE-01
 * @contract none
 * @hf      HF-CUS-23-error-offline-empty-and-slow-network-sta.html (main, each-card-is-a-state-of-a-real-screen)
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * The review picture of HF-CUS-23: every card once, then the map of the real screen where each card is shown. Fixed sample data only.
 * In plain words: what the review route draws; it is not part of the customer build.
 */
'use client';

import type { ReactElement } from 'react';
import { StateCards, type StateKind } from '@/components/shared/StateMessage';
import { ROUTES } from '@/constants/addressMap';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';

/** Fixed sample: where each card is shown on a real screen, and the name of that state (from the drawing). */
const MAP: ReadonlyArray<{ kind: StateKind; screen: string; state: string; href: string }> = [
  { kind: 'offline', screen: 'Quiz question', state: 'Avatar window, No connection', href: ROUTES.home },
  { kind: 'server', screen: 'Any screen', state: 'Avatar window, Video cannot be loaded', href: ROUTES.home },
  { kind: 'empty', screen: 'Home: the three stages', state: 'Certificate not yet earned', href: ROUTES.home },
  { kind: 'slow', screen: 'Lesson tip (Awareness)', state: 'Picture slow to load', href: ROUTES.home },
  { kind: 'codeFailed', screen: 'Registration', state: 'Text message could not be sent', href: ROUTES.register },
  { kind: 'blocked', screen: 'Avatar conversation window', state: 'Microphone blocked', href: ROUTES.home },
];

/**
 * Class RTM: ST-CUS02-010-FE-01 | US-CUS02-010 | none | criteria none of its own (platform controls apply)
 * @class StateReview
 * In plain words: Review build only: shows each card once, then where each card appears. Text from UseText; sample data is fixed.
 * @dependencies StateMessage (ST-CUS02-010-FE-02)
 */
export function StateReview({ store = languageStore }: { readonly store?: LanguageStore }): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  return (
    <>
      <div className="cx-body">
        <h1 className="cx-title">{t('states.review.title')}</h1>
        <p className="cx-sub" style={{ fontSize: 15 }}>{t('states.review.sub')}</p>
        <StateCards store={store} />
      </div>
      <div className="cx-body">
        <h1 className="cx-title">{t('states.review.title')}</h1>
        <p className="cx-sub" style={{ fontSize: 15 }}>{t('states.review.mapSub')}</p>
        <div className="cb-map">
          {MAP.map((row) => (
            <a key={row.kind} className="cx-row" href={row.href}>
              <span className="g">
                <b>{t(`states.${row.kind}.title`)}</b>
                <small>{`${t('states.review.shownOn', { screen: row.screen })} · state: `}<u>{row.state}</u></small>
              </span>
            </a>
          ))}
        </div>
        <p className="cx-note">{t('states.review.note')}</p>
      </div>
    </>
  );
}
