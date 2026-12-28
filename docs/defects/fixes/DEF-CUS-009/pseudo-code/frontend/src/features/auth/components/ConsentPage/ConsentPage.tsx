/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-009-FE-02
 * @story US-CUS01-009
 * @contract API-AUTH-08
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-03-consent.html  (states: main, hindi-text, full-text-failed-to-load)
 */

/**
 * Class RTM: ST-CUS01-009-FE-02 | US-CUS01-009 | API-AUTH-08 | criteria AC-SEC-CUS-03-06
 * @class ConsentPage
 * @owasp A03 AC-SEC-CUS-03-06
 * Control (A03): Consent text shown on the screen is plain text [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * In plain words: Draws cx-asst compact, cx-title of the screen (CUS-03 Consent (main); CUS-03 Full text failed to load; CUS-03 Hindi text). All text comes from UseText.
 * @dependencies ConsentApi.notice (ST-CUS01-009-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); ConsentChoices.render (ST-CUS01-009-FE-03); RegistrationDraftStore.save (ST-CUS01-008-FE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function ConsentPage(): unknown {

  /**
   * @story US-CUS01-009  @contract API-AUTH-08  @subtask ST-CUS01-009-FE-02
   * In plain words: useConsentNotice calls ConsentApi.notice in the chosen language.
   * @dependencies ConsentApi.notice (ST-CUS01-009-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); ConsentChoices.render (ST-CUS01-009-FE-03); RegistrationDraftStore.save (ST-CUS01-008-FE-10)
   */
  function render(): void {
    // TODO: 1 useConsentNotice calls ConsentApi.notice in the chosen language.
    // TODO: 2 Show summary, three choices (the learning record ticked, marked needed and locked), the
    //       never-kept note (nothing about children, no identity document number, no face or voice
    //       recording), the note on changing choices later, and Read the full text.
    // TODO: 3 All text from the server is shown as plain text through OutputEncoder.render.
    // TODO: 4 Back to registration or the back arrow saves the choices in RegistrationDraftStore.
  }
}

<mark class="fix">// @fix DEF-CUS-009
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-009-FE-02
 * @story US-CUS01-009
 * @contract API-AUTH-08
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-03-consent.html  (states: main, hindi-text, full-text-failed-to-load)
 */

'use client';

import { useEffect, useState, type ReactElement } from 'react';
import { ActionBar } from '@/components/ui/ActionBar';
import { AlertBanner } from '@/components/ui/AlertBanner';
import { AssistantGreeting } from '@/components/shared/AssistantGreeting';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { ROUTES, routeWith } from '@/constants/addressMap';
import { makeText, useLanguage } from '@/lib/use-text';
import { tenantLookStore, type TenantLookStore } from '@/providers/tenant.provider';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { registrationDraftStore, type RegistrationDraftStore } from '@/store/registration-draft.store';
import { ConsentChoices, type ChoiceValues } from '@/features/auth/components/ConsentChoices';
import { FullTextPanel, type PanelState } from '@/features/auth/components/FullTextPanel';
import { applyEntryLook } from '@/features/auth/components/WelcomePage';
import { useConsentNotice, type ConsentNoticeQuery, type ConsentNoticeState } from '@/features/auth/hooks/useConsentNotice';
import { useEntry, type EntryQuery } from '@/features/auth/hooks/useEntry';
import type { ConsentApi } from '@/features/auth/services/consent.service';

/** Back to registration (or the back arrow): the choices are kept in the draft first. */
export function leaveConsent(draft: RegistrationDraftStore, values: ChoiceValues): void {
  draft.save({ messages: values.messages === true, improveLessons: values.improveLessons === true });
}

export interface ConsentViewProps {
  readonly state: ConsentNoticeState;
  readonly values: ChoiceValues;
  readonly onValues?: (values: ChoiceValues) => void;
  readonly dealerToken?: string;
  readonly onReload?: () => void;
  readonly api?: Pick<ConsentApi, 'notice'>;
  /** The state the full text panel starts in (used by the tests). */
  readonly panelInitial?: PanelState;
  readonly draft?: RegistrationDraftStore;
  readonly store?: LanguageStore;
}

/** The picture of the consent screen for one state of the notice; all text of the notice is shown as plain text. */
export function ConsentView({ state, values, onValues, dealerToken, onReload, api, panelInitial, draft = registrationDraftStore, store = languageStore }: ConsentViewProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const back = { label: t('auth.consent.back'), href: routeWith(ROUTES.register, { dealerToken, lang: language }), onClick: () => leaveConsent(draft, values) };
  if (state.status === 'loading') return <div className="cx-body" aria-busy="true" />;
  if (state.status === 'failed') {
    return (
      <>
        <div className="cx-body">
          <AlertBanner kind="err" text={t('auth.consent.loadFailed')} actions={<button type="button" className="cx-btn sec" onClick={onReload}>{t('auth.consent.tryAgain')}</button>} />
        </div>
        <ActionBar primary={back} />
      </>
    );
  }
  const { notice } = state;
  return (
    <>
      <div className="cx-body">
        <AssistantGreeting variant="compact" text={notice.summary} />
        <h1 className="cx-title">{t('auth.consent.title')}</h1>
        <ConsentChoices choices={notice.choices} values={values} onChange={onValues} draft={draft} store={store} />
<mark class="fix">// @fix DEF-CUS-009
<del>        <AlertBanner kind="plain"></del>
        <AlertBanner kind="plain" icon={<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>}>
</mark>
          <OutputEncoder text={notice.neverKept} />
        </AlertBanner>
        <FullTextPanel language={language} api={api} initial={panelInitial} store={store} />
        <p className="cx-note">{t('auth.consent.changeLater')}</p>
      </div>
      <ActionBar primary={back} />
    </>
  );
}

export interface ConsentPageProps {
  readonly dealerToken?: string;
  readonly lang?: string;
  readonly query?: ConsentNoticeQuery;
  readonly entryQuery?: EntryQuery;
  readonly api?: Pick<ConsentApi, 'notice'>;
  readonly lookStore?: TenantLookStore;
  readonly draft?: RegistrationDraftStore;
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS01-009-FE-02 | US-CUS01-009 | API-AUTH-08 | criteria AC-SEC-CUS-03-06
 * @class ConsentPage
 * @owasp A03 AC-SEC-CUS-03-06
 * Control (A03): Consent text shown on the screen is plain text [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * In plain words: Draws cx-asst compact, cx-title of the screen (CUS-03 Consent (main); CUS-03 Full text failed to load; CUS-03 Hindi text). All text comes from UseText.
 * @dependencies ConsentApi.notice (ST-CUS01-009-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); ConsentChoices.render (ST-CUS01-009-FE-03); RegistrationDraftStore.save (ST-CUS01-008-FE-10)
 */
export function ConsentPage({ dealerToken, query, entryQuery, api, lookStore = tenantLookStore, draft = registrationDraftStore, store = languageStore }: ConsentPageProps): ReactElement {
  const language = useLanguage(store);
  const { state, reload } = useConsentNotice(language, query);
  const entry = useEntry({ dealerToken }, entryQuery);
  const [values, setValues] = useState<ChoiceValues>(() => ({ messages: draft.read()?.messages ?? true, improveLessons: draft.read()?.improveLessons ?? false }));
  useEffect(() => applyEntryLook(lookStore, entry), [entry, lookStore]);
  return <ConsentView state={state} values={values} onValues={setValues} dealerToken={dealerToken} onReload={reload} api={api} draft={draft} store={store} />;
}

</mark>
