/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/components/shared/StateMessage/StateMessage.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-010-FE-02
 * @story US-CUS02-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-CUS-23-error-offline-empty-and-slow-network-sta.html  (states: main, each-card-is-a-state-of-a-real-screen)
 */

/**
 * Class RTM: ST-CUS02-010-FE-02 | US-CUS02-010 | none | criteria none of its own (platform controls apply)
 * @class StateMessage
 * In plain words: Draws cb-err-grid, cb-ecard, h; cb-bar (slow progress bar); cb-map, cx-row g (empty card links) of the screen (CUS-23 Each card is a state of a real screen; CUS-23 Error, offline, empty and slow-network states (main)). All text comes from UseText. Others use it: Show one card for offline, server error, empty, slow, text message not sent, microphone or camera blocked; a real screen asks for the one matching card.
 * @dependencies ErrorText.forResponse (ST-CUS02-010-FE-03); ErrorText.forCodeFailure (ST-CUS02-010-FE-03); ConnectionStatus.online (ST-CUS02-011-FE-03); UseText.useText (other epic or framework); AlertBanner.render (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function StateMessage(): unknown {

  /**
   * @story US-CUS02-010  @contract none  @subtask ST-CUS02-010-FE-02
   * In plain words: one card per situation: offline (answers are kept and sent when the connection returns, Try again), something went wrong on our side (not the customer's fault, Try again), nothing here ...
   * @dependencies ErrorText.forResponse (ST-CUS02-010-FE-03); ErrorText.forCodeFailure (ST-CUS02-010-FE-03); ConnectionStatus.online (ST-CUS02-011-FE-03); UseText.useText (other epic or framework); AlertBanner.render (other epic or framework)
   */
  function render(): void {
    // TODO: 1 One card per situation: offline (answers are kept and sent when the connection returns,
    //       Try again), something went wrong on our side (not the customer's fault, Try again), nothing here
    //       yet (what to finish first, Go to the lessons), slow connection (still trying, progress bar, Keep
    //       waiting), text message not sent (check the number), microphone or camera blocked (allow it in
    //       the phone settings, Type instead).
    // TODO: 2 Only the one matching card is shown on a real screen, in the customer's language.
    // TODO: 3 Text from UseText; wording of the tenant is TBD-CUS02-08.
  }
}

<mark class="fix">// @fix DEF-CUS-008
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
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

<mark class="fix">// @fix DEF-CUS-008
<del>const ICONS: Record<StateKind, string> = {</del>
<del>  offline: 'M3 3l18 18M8.5 16.5a5 5 0 017 0M5 12.5a10 10 0 015-2.7M12 20h.01',</del>
<del>  server: 'M12 8v5M12 16h.01M12 3a9 9 0 100 18 9 9 0 000-18z',</del>
<del>  empty: 'M4 7h16M4 12h16M4 17h10',</del>
<del>  slow: 'M12 6v6l4 2M12 3a9 9 0 100 18 9 9 0 000-18z',</del>
<del>  codeFailed: 'M4 5h16v11H8l-4 4V5z',</del>
<del>  blocked: 'M12 3a3 3 0 013 3v5a3 3 0 01-6 3zM5 11a7 7 0 0014 0M3 3l18 18',</del>
/** The shapes of HF-CUS-23, one per card. */
const ICONS: Record<StateKind, ReactElement> = {
  offline: <><path d="m2 2 20 20" /><path d="M8.5 16.4a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 4.2-2.7M10.7 5.1A15 15 0 0 1 22 8.8M5 12.9a10 10 0 0 1 5.2-2.7M16.8 11.2a10 10 0 0 1 2.2 1.7M12 20h.01" /></>,
  server: <><rect x="3" y="3" width="18" height="8" rx="2" /><rect x="3" y="13" width="18" height="8" rx="2" /><path d="M7 7h.01M7 17h.01" /></>,
  empty: <><path d="M22 12h-6l-2 3h-4l-2-3H2" /><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z" /></>,
  slow: <path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4A2 2 0 0 0 17 6.2V2" />,
  codeFailed: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="m9.5 7.5 5 5M14.5 7.5l-5 5" /></>,
  blocked: <><path d="m2 2 20 20" /><path d="M9 9v2a3 3 0 0 0 5.1 2.1M15 9.3V5a3 3 0 0 0-5.7-1.3" /><path d="M5 11a7 7 0 0 0 11.2 5.6M19 11a7 7 0 0 1-.6 2.8M12 18v4" /></>,
</mark>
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
<mark class="fix">// @fix DEF-CUS-008
<del>          <path d={ICONS[kind]} /></del>
          {ICONS[kind]}
</mark>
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

</mark>
