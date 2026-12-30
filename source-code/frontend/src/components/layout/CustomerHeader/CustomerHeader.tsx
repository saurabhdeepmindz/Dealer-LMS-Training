/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/layout/CustomerHeader/CustomerHeader.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-16
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

'use client';

import { AppLink } from '@/components/ui/AppLink';
import type { ReactElement } from 'react';
import { LanguageSwitch } from '@/components/layout/LanguageSwitch';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { ROUTES } from '@/constants/addressMap';
import { makeText, useLanguage } from '@/lib/use-text';
import { useLook } from '@/providers/tenant.provider';
import type { Language } from '@/store/language.store';

export interface CustomerHeaderProps {
  /** Address of the back arrow; the arrow is drawn only when it is given. */
  readonly backHref?: string;
  /** Address of the logo (the welcome screen, with the dealer token). */
  readonly homeHref?: string;
  readonly menuHref?: string;
  readonly onLanguageChange?: (language: Language) => void;
}

const ICON = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/**
 * Class RTM: ST-CUS01-007-FE-16 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class CustomerHeader
 * In plain words: Draws the header: logo, programme name, language switch and, on inner screens, a back arrow.
 * @dependencies TenantProvider (ST-CUS01-007-FE-14); LanguageSwitch (ST-CUS01-007-FE-17); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 */
export function CustomerHeader({ backHref, homeHref = ROUTES.welcome, menuHref = ROUTES.menu, onLanguageChange }: CustomerHeaderProps): ReactElement {
  const look = useLook();
  const language = useLanguage();
  const t = makeText({ current: () => language });
  const mark = (Array.from(look.programmeName)[0] ?? '').toUpperCase();
  return (
    <header className="cx-head">
      <div className="cx-head-l">
        {backHref ? (
          <AppLink className="cx-back" href={backHref} aria-label={t('auth.common.back')}>
            <svg className="ic" {...ICON}>
              <path d="m12 19-7-7 7-7M19 12H5" />
            </svg>
          </AppLink>
        ) : null}
        <AppLink className="cx-logo" href={homeHref}>
          <span className="cx-logo-mark">{look.logo ? <img src={look.logo} alt="" width={32} height={32} /> : mark}</span>
          <span className="cx-logo-text">
            <b>
              <OutputEncoder text={look.programmeName} />
            </b>
          </span>
        </AppLink>
      </div>
      <div className="cx-head-r">
        <LanguageSwitch onChange={onLanguageChange} />
        <AppLink className="cx-menu-btn" href={menuHref} aria-label={t('auth.common.menu')}>
          <svg className="ic" {...ICON}>
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </AppLink>
      </div>
    </header>
  );
}
