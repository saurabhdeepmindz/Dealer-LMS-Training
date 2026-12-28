/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-007-FE-02
 * @story US-CUS01-007
 * @contract API-AUTH-09
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-02 | US-CUS01-007 | API-AUTH-09 | criteria AC-SEC-CUS-01-03
 * @class WelcomePage
 * @owasp A03 AC-SEC-CUS-01-03
 * Control (A03): Dealer token and language shown on the welcome screen are plain text and nothing runs [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * In plain words: Draws cx-center, cx-avatar xl, cx-title, cx-sub; cx-note of the screen (CUS-01 Hindi text; CUS-01 Kiosk with a dealer name from the QR; CUS-01 Welcome (main)). All text comes from UseText.
 * @dependencies EntryApi.resolve (ST-CUS01-007-FE-05); TenantProvider.setLook (ST-CUS01-007-FE-14); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); UseText.useText (ST-CUS01-007-FE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function WelcomePage(): unknown {

  /**
   * @story US-CUS01-007  @contract API-AUTH-09  @subtask ST-CUS01-007-FE-02
   * In plain words: useEntry calls EntryApi.resolve (ApiClient).
   * @dependencies EntryApi.resolve (ST-CUS01-007-FE-05); TenantProvider.setLook (ST-CUS01-007-FE-14); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); UseText.useText (ST-CUS01-007-FE-11)
   */
  function render(): void {
    // TODO: 1 useEntry calls EntryApi.resolve (ApiClient).
    // TODO: 2 On a resolved dealer show logo, programme name, assistant greeting, dealer name
    //       (DealerLine), Get started and I already registered (ActionBar).
    // TODO: 3 On 404 or DEALER_INACTIVE show AlertBanner and do not offer Get started.
    // TODO: 4 Every server or URL value is shown through OutputEncoder.render (plain text).
    // TODO: 5 Hindi: LanguageSwitch sets LanguageStore; all text from UseText.
  }
}

<mark class="fix">// @fix DEF-CUS-007
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-02
 * @story US-CUS01-007
 * @contract API-AUTH-09
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

'use client';

import { useEffect, type ReactElement } from 'react';
import { ActionBar } from '@/components/ui/ActionBar';
import { AlertBanner } from '@/components/ui/AlertBanner';
import { AssistantGreeting } from '@/components/shared/AssistantGreeting';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { ROUTES, routeWith } from '@/constants/addressMap';
import { makeText, useLanguage } from '@/lib/use-text';
import { tenantLookStore, useLook, type TenantLookStore } from '@/providers/tenant.provider';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { DealerLine } from '@/features/auth/components/DealerLine';
import { useEntry, type EntryQuery, type EntryStatus } from '@/features/auth/hooks/useEntry';
import { isLanguage } from '@/features/auth/types/auth.types';

export interface WelcomeViewProps {
  readonly entry: EntryStatus;
  /** The dealer token of the address (it travels on to the next screens in their address). */
  readonly dealerToken?: string;
  readonly onRetry?: () => void;
  readonly store?: LanguageStore;
}

/** The look of the entry answer goes to the tenant store, so the header and the greeting of every screen use it. */
export function applyEntryLook(lookStore: Pick<TenantLookStore, 'setLook'>, entry: EntryStatus): void {
  if (entry.status === 'resolved' || entry.status === 'inactive') lookStore.setLook(entry.answer.tenant);
}

/** The picture of the welcome screen for one state of the entry; every server or address value goes through OutputEncoder. */
export function WelcomeView({ entry, dealerToken, onRetry, store = languageStore }: WelcomeViewProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const look = useLook();
  if (entry.status === 'loading') return <div className="cx-body" aria-busy="true" />;
  if (entry.status === 'unavailable' || entry.status === 'inactive') {
    return (
      <div className="cx-body">
        <AlertBanner kind="warn" title={t('auth.welcome.inactiveTitle')} text={t('auth.welcome.inactiveBody')} />
      </div>
    );
  }
  if (entry.status === 'error') {
    return (
      <div className="cx-body">
        <AlertBanner kind="err" text={t('auth.welcome.loadFailed')} actions={<button type="button" className="cx-btn sec" onClick={onRetry}>{t('auth.consent.tryAgain')}</button>} />
      </div>
    );
  }
<mark class="fix">// @fix DEF-CUS-007
<del>  const { tenant, dealerName } = entry.answer;</del>
  const { tenant, dealerName, kiosk } = entry.answer;
</mark>
  const initial = (Array.from(tenant.assistantName)[0] ?? 'A').toUpperCase();
  const next = { dealerToken, lang: language };
  return (
    <>
      <div className="cx-body">
        <div className="cx-center" style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', padding: '12px 0' }}>
          {look.logo ? <img src={look.logo} alt="" width={64} height={64} /> : null}
          <span className="cx-avatar xl" aria-hidden="true">{initial}</span>
          <h1 className="cx-title lg" style={{ margin: 0 }}>
            <OutputEncoder text={t('auth.welcome.title', { programme: tenant.programmeName })} />
          </h1>
          <p className="cx-sub" style={{ maxWidth: 420 }}>{t('auth.welcome.sub')}</p>
<mark class="fix">// @fix DEF-CUS-007
<del>          {dealerName ? <div style={{ alignSelf: 'stretch' }}><DealerLine name={dealerName} variant="kiosk" store={store} /></div> : null}</del>
          {kiosk && dealerName ? <div style={{ alignSelf: 'stretch' }}><DealerLine name={dealerName} variant="kiosk" store={store} /></div> : null}
</mark>
          <div style={{ width: '100%', maxWidth: 520, textAlign: 'left' }}>
            <AssistantGreeting text={t('auth.welcome.greeting', { assistant: tenant.assistantName })} />
          </div>
          <div className="cx-chips" style={{ justifyContent: 'center' }}>
            <span className="cx-pill">{t('auth.welcome.stage1')}</span>
            <span className="cx-pill">{t('auth.welcome.stage2')}</span>
            <span className="cx-pill">{t('auth.welcome.stage3')}</span>
          </div>
          <p className="cx-note">{t('auth.welcome.languageNote')}</p>
        </div>
      </div>
      <ActionBar primary={{ label: t('auth.welcome.start'), href: routeWith(ROUTES.register, next) }} secondary={{ label: t('auth.welcome.registered'), href: routeWith(ROUTES.code, next) }} />
    </>
  );
}

export interface WelcomePageProps {
  /** From the QR address. */
  readonly dealerToken?: string;
  /** From the address (en or hi); anything else is ignored. */
  readonly lang?: string;
  readonly query?: EntryQuery;
  readonly lookStore?: TenantLookStore;
  readonly store?: LanguageStore;
  readonly retry?: () => void;
}

/**
 * Class RTM: ST-CUS01-007-FE-02 | US-CUS01-007 | API-AUTH-09 | criteria AC-SEC-CUS-01-03
 * @class WelcomePage
 * @owasp A03 AC-SEC-CUS-01-03
 * Control (A03): Dealer token and language shown on the welcome screen are plain text and nothing runs [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * In plain words: Draws cx-center, cx-avatar xl, cx-title, cx-sub; cx-note of the screen (CUS-01 Hindi text; CUS-01 Kiosk with a dealer name from the QR; CUS-01 Welcome (main)). All text comes from UseText.
 * @dependencies EntryApi.resolve (ST-CUS01-007-FE-05); TenantProvider.setLook (ST-CUS01-007-FE-14); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); UseText.useText (ST-CUS01-007-FE-11)
 */
export function WelcomePage({ dealerToken, lang, query, lookStore = tenantLookStore, store = languageStore, retry = () => window.location.reload() }: WelcomePageProps): ReactElement {
  const entry = useEntry({ dealerToken }, query);
  useEffect(() => {
    if (isLanguage(lang)) store.set(lang);
  }, [lang, store]);
  useEffect(() => applyEntryLook(lookStore, entry), [entry, lookStore]);
  return <WelcomeView entry={entry} dealerToken={dealerToken} onRetry={retry} store={store} />;
}

</mark>
