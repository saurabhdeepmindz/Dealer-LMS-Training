/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/components/shared/StateMessage/StateMessage.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-010-FE-02
 * @story US-CUS02-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-CUS-23-error-offline-empty-and-slow-network-sta.html  (states: main, each-card-is-a-state-of-a-real-screen)
 */

'use client';

import type { ReactElement } from 'react';
import { useText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { ROUTES } from '@/constants/addressMap';
import { ConnectionStatus } from '@/lib/connection-status';

export const STATE_KINDS = ['offline', 'server', 'empty', 'slow', 'codeFailed', 'blocked'] as const;
export type StateKind = (typeof STATE_KINDS)[number];

const ICONS: Record<StateKind, string> = {
  offline: 'M3 3l18 18M8.5 16.5a5 5 0 017 0M5 12.5a10 10 0 015-2.7M12 20h.01',
  server: 'M12 8v5M12 16h.01M12 3a9 9 0 100 18 9 9 0 000-18z',
  empty: 'M4 7h16M4 12h16M4 17h10',
  slow: 'M12 6v6l4 2M12 3a9 9 0 100 18 9 9 0 000-18z',
  codeFailed: 'M4 5h16v11H8l-4 4V5z',
  blocked: 'M12 3a3 3 0 013 3v5a3 3 0 01-6 3zM5 11a7 7 0 0014 0M3 3l18 18',
};

/** The default link of a card: where the drawing sends the customer. A card without a link is a button. */
const LINKS: Partial<Record<StateKind, string>> = { empty: ROUTES.home, codeFailed: ROUTES.register };

export interface StateMessageProps {
  readonly kind: StateKind;
  /** Called when the button of the card is tapped (Try again, Keep waiting). */
  readonly onAction?: () => void;
  /** Replaces the default link of the card (Type instead goes to the question box). */
  readonly actionHref?: string;
  readonly store?: LanguageStore;
}

/** Which card a real screen shows: offline when the device is offline or the call never reached the server, otherwise the server card. */
export function stateFor(failure: unknown, connection: Pick<ConnectionStatus, 'online'>): StateKind {
  if (!connection.online()) return 'offline';
  const code = failure && typeof failure === 'object' ? (failure as { code?: unknown }).code : undefined;
  return code === 'NETWORK_ERROR' ? 'offline' : 'server';
}

/**
 * Class RTM: ST-CUS02-010-FE-02 | US-CUS02-010 | none | criteria none of its own (platform controls apply)
 * @class StateMessage
 * In plain words: Draws cb-err-grid, cb-ecard, h; cb-bar (slow progress bar); cb-map, cx-row g of the screen (CUS-23). All text comes from UseText. Others use it: a real screen asks for the one matching card.
 * @dependencies ErrorText.forResponse (ST-CUS02-010-FE-03); ConnectionStatus.online (ST-CUS02-011-FE-03); UseText.useText (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function StateMessage({ kind, onAction, actionHref, store = languageStore }: StateMessageProps): ReactElement {
  const t = useText(store);
  useLanguage(store);
  const href = actionHref ?? LINKS[kind];
  const label = t(`states.${kind}.action`);
  return (
    <div className="cb-ecard">
      <div className="h">
        <svg className="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={ICONS[kind]} />
        </svg>
        <span>{t(`states.${kind}.title`)}</span>
      </div>
      <p>{t(`states.${kind}.body`)}</p>
      {kind === 'slow' ? <div className="cb-bar"><i></i></div> : null}
      {href ? <a className="cx-btn sec" href={href}>{label}</a> : <button type="button" className="cx-btn sec" onClick={onAction}>{label}</button>}
    </div>
  );
}

/** Every card once, for the review page. */
export function StateCards({ store = languageStore, onAction }: { readonly store?: LanguageStore; readonly onAction?: (kind: StateKind) => void }): ReactElement {
  return (
    <div className="cb-err-grid">
      {STATE_KINDS.map((kind) => (
        <StateMessage key={kind} kind={kind} store={store} onAction={onAction ? () => onAction(kind) : undefined} />
      ))}
    </div>
  );
}
