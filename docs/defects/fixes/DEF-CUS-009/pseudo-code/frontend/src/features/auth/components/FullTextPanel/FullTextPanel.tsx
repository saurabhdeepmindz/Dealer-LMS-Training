/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-009-FE-04
 * @story US-CUS01-009
 * @contract API-AUTH-08
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-03-consent.html  (states: main, hindi-text, full-text-failed-to-load)
 */

/**
 * Class RTM: ST-CUS01-009-FE-04 | US-CUS01-009 | API-AUTH-08 | criteria none of its own (platform controls apply)
 * @class FullTextPanel
 * In plain words: Draws cx-note, cx-link ft (full text) of the screen (CUS-03 Consent (main); CUS-03 Full text failed to load; CUS-03 Hindi text). All text comes from UseText.
 * @dependencies ConsentApi.notice (ST-CUS01-009-FE-06); AlertBanner.render (ST-CUS01-007-FE-20)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function FullTextPanel(): unknown {

  /**
   * @story US-CUS01-009  @contract API-AUTH-08  @subtask ST-CUS01-009-FE-04
   * In plain words: load the full text on tap; if it cannot be loaded show the message with Try again and Back to registration (state CUS-03 full text failed to load).
   * @dependencies ConsentApi.notice (ST-CUS01-009-FE-06); AlertBanner.render (ST-CUS01-007-FE-20)
   */
  function render(): void {
    // TODO: Load the full text on tap; if it cannot be loaded show the message with Try again and Back
    //       to registration (state CUS-03 full text failed to load).
  }
}

<mark class="fix">// @fix DEF-CUS-009
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-009-FE-04
 * @story US-CUS01-009
 * @contract API-AUTH-08
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-03-consent.html  (states: main, hindi-text, full-text-failed-to-load)
 */

'use client';

import { useState, type ReactElement } from 'react';
import { AlertBanner } from '@/components/ui/AlertBanner';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { ConsentApi } from '@/features/auth/services/consent.service';
import type { Language } from '@/features/auth/types/auth.types';

export type PanelState =
  | { readonly status: 'closed' }
  | { readonly status: 'loading' }
  | { readonly status: 'open'; readonly text: string }
  | { readonly status: 'failed' };

const pending = new WeakMap<object, Promise<PanelState>>();

/** The full text is loaded on the tap; a double tap shares one call; a failure or an empty text gives the failed state. */
export function loadFullText(api: Pick<ConsentApi, 'notice'>, language: Language): Promise<PanelState> {
  const running = pending.get(api);
  if (running) return running;
  const call = api
    .notice(language)
    .then((n): PanelState => (n.fullText.trim() ? { status: 'open', text: n.fullText } : { status: 'failed' }))
    .catch((): PanelState => ({ status: 'failed' }))
    .finally(() => pending.delete(api));
  pending.set(api, call);
  return call;
}

export interface FullTextPanelProps {
  readonly language: Language;
  /** Address of the registration screen; when given, the failed state also offers Back to registration (the consent screen has its own button). */
  readonly backHref?: string;
  readonly api?: Pick<ConsentApi, 'notice'>;
  /** The state to start in (used by the tests and by a screen that already has the text). */
  readonly initial?: PanelState;
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS01-009-FE-04 | US-CUS01-009 | API-AUTH-08 | criteria none of its own (platform controls apply)
 * @class FullTextPanel
 * In plain words: Draws cx-note, cx-link ft (full text) of the screen (CUS-03 Consent (main); CUS-03 Full text failed to load; CUS-03 Hindi text). All text comes from UseText.
 * @dependencies ConsentApi.notice (ST-CUS01-009-FE-06); AlertBanner.render (ST-CUS01-007-FE-20)
 */
export function FullTextPanel({ language, backHref, api, initial = { status: 'closed' }, store = languageStore }: FullTextPanelProps): ReactElement {
  const shown = useLanguage(store);
  const t = makeText({ current: () => shown });
  const [state, setState] = useState<PanelState>(initial);
  const [client] = useState(() => api ?? new ConsentApi());
  const open = state.status === 'open' || state.status === 'failed';
  const tap = (): void => {
    if (state.status === 'loading') return;
    if (state.status === 'open') return setState({ status: 'closed' });
    setState({ status: 'loading' });
    void loadFullText(client, language).then(setState);
  };
  return (
    <div>
      <button type="button" className="cx-link" data-ft aria-expanded={open ? 'true' : 'false'} aria-busy={state.status === 'loading' ? 'true' : undefined} disabled={state.status === 'loading'} onClick={tap}>
        {open ? t('auth.consent.hideFull') : t('auth.consent.readFull')}
<mark class="fix">// @fix DEF-CUS-009
        <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
</mark>
      </button>
      {state.status === 'failed' ? (
        <AlertBanner
          kind="err"
          title={t('auth.consent.fullFailedTitle')}
          text={t('auth.consent.fullFailedBody')}
          actions={
            <>
              <button type="button" className="cx-btn sec" onClick={tap}>{t('auth.consent.tryAgain')}</button>
              {backHref ? <a className="cx-btn" href={backHref}>{t('auth.consent.back')}</a> : null}
            </>
          }
        />
      ) : null}
      {state.status === 'open' ? (
        <div className="cx-card" style={{ maxHeight: 300, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {state.text.split(/\n{2,}/).map((part, i) => (
            <p key={i} className="cx-note" style={{ font: '400 14px/1.55 var(--font-body)' }}>
              <OutputEncoder text={part} multiline />
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

</mark>
