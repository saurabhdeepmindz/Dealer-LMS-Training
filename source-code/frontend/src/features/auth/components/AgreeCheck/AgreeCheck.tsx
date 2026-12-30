/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/AgreeCheck/AgreeCheck.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-008-FE-03
 * @story US-CUS01-008
 * @contract none
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

'use client';

import { AppLink } from '@/components/ui/AppLink';
import { useLook } from '@/providers/tenant.provider';
import type { ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { registrationDraftStore, type RegistrationDraftStore } from '@/store/registration-draft.store';

export interface AgreeCheckProps {
  readonly checked: boolean;
  /** Address of the consent screen (with the dealer token and the language). */
  readonly readHref: string;
  /** True when the form was checked with the box unticked. */
  readonly error?: boolean;
  readonly onChange?: (checked: boolean) => void;
  /** Called before the consent screen opens, so the screen can save the fields the customer typed. */
  readonly onBeforeRead?: () => void;
  readonly draft?: RegistrationDraftStore;
  readonly store?: LanguageStore;
}

/** The box is ticked or unticked: the draft keeps it and the screen is told. */
export function tickAgreement(draft: RegistrationDraftStore, checked: boolean, onChange?: (checked: boolean) => void): void {
  draft.save({ agreed: checked });
  onChange?.(checked);
}

/** The link to the consent text is followed: the screen saves its fields first. */
export function openConsent(draft: RegistrationDraftStore, onBeforeRead?: () => void): void {
  onBeforeRead?.();
  draft.save({});
}

/**
 * Class RTM: ST-CUS01-008-FE-03 | US-CUS01-008 | none | criteria none of its own (platform controls apply)
 * @class AgreeCheck
 * In plain words: The agreement tick box with the link Read what you agree to.
 * @dependencies RegistrationDraftStore.save (ST-CUS01-008-FE-10)
 */
export function AgreeCheck({ checked, readHref, error, onChange, onBeforeRead, draft = registrationDraftStore, store = languageStore }: AgreeCheckProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const look = useLook();
  return (
    <div className={error ? 'cx-field invalid' : 'cx-field'} id="field-agree">
      <label className="cx-check">
        <input type="checkbox" id="agree" name="agree" checked={checked} onChange={(e) => tickAgreement(draft, e.target.checked, onChange)} aria-invalid={error ? true : false} aria-describedby={error ? 'agree-err' : undefined} />
        <span>
          {t('auth.register.agree', { owner: look.ownerName || t('auth.register.ownerUnnamed') })}{' '}
          <AppLink className="cx-link" data-s="link-inline" href={readHref} onClick={() => openConsent(draft, onBeforeRead)}>
            {t('auth.register.readAgree')}
          </AppLink>
        </span>
      </label>
      {error ? (
        <div className="cx-err" data-s="mt4" id="agree-err" role="alert">
          {t('auth.register.agreeError')}
        </div>
      ) : null}
    </div>
  );
}
