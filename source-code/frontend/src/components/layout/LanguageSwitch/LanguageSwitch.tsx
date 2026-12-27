/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/layout/LanguageSwitch/LanguageSwitch.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-17
 * @story US-CUS01-007
 * @contract API-AUTH-10
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

'use client';

import type { ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type Language, type LanguageStore } from '@/store/language.store';

const OPTIONS: ReadonlyArray<{ readonly language: Language; readonly key: string }> = [
  { language: 'en', key: 'auth.common.langEn' },
  { language: 'hi', key: 'auth.common.langHi' },
];

export interface LanguageSwitchProps {
  readonly store?: LanguageStore;
  /** Told after the language changed; the screen saves it with ProfileApi after sign-in (a shared component does not call a feature). */
  readonly onChange?: (language: Language) => void;
}

/** Sets the language store; tells the screen only when the language really changed. */
export function chooseLanguage(store: LanguageStore, language: Language, onChange?: (language: Language) => void): void {
  const before = store.current();
  const after = store.set(language);
  if (after !== before) onChange?.(after);
}

/**
 * Class RTM: ST-CUS01-007-FE-17 | US-CUS01-007 | API-AUTH-10 | criteria none of its own (platform controls apply)
 * @class LanguageSwitch
 * In plain words: The EN / Hindi switch.
 * @dependencies LanguageStore.set (ST-CUS01-007-FE-21); ProfileApi.saveLanguage (ST-CUS01-007-FE-06)
 */
export function LanguageSwitch({ store = languageStore, onChange }: LanguageSwitchProps): ReactElement {
  const current = useLanguage(store);
  const t = makeText({ current: () => current });
  return (
    <div className="cx-lang" role="group" aria-label={t('auth.common.language')}>
      {OPTIONS.map(({ language, key }) => (
        <button
          key={language}
          type="button"
          className={language === current ? 'on' : undefined}
          data-l={language}
          aria-pressed={language === current}
          onClick={() => chooseLanguage(store, language, onChange)}
        >
          {t(key)}
        </button>
      ))}
    </div>
  );
}
