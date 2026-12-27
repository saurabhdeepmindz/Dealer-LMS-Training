/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/layout/CustomerShell/CustomerShell.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-15
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

'use client';

import type { ReactElement, ReactNode } from 'react';
import { CustomerHeader } from '@/components/layout/CustomerHeader';
import { TenantProvider } from '@/providers/tenant.provider';
import type { Language } from '@/store/language.store';

export interface CustomerShellProps {
  readonly children?: ReactNode;
  readonly backHref?: string;
  readonly homeHref?: string;
  /** The place the idle notice of EPIC-CUS-02 fills. */
  readonly idleSlot?: ReactNode;
  readonly onLanguageChange?: (language: Language) => void;
}

/**
 * Class RTM: ST-CUS01-007-FE-15 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class CustomerShell
 * In plain words: The frame of every customer screen: header, body and action bar, with the tenant look as CSS variables.
 * @dependencies CustomerHeader (ST-CUS01-007-FE-16); ActionBar (ST-CUS01-007-FE-19); TenantProvider (ST-CUS01-007-FE-14)
 */
export function CustomerShell({ children, backHref, homeHref, idleSlot, onLanguageChange }: CustomerShellProps): ReactElement {
  return (
    <TenantProvider>
      <div className="cx-app">
        <CustomerHeader backHref={backHref} homeHref={homeHref} onLanguageChange={onLanguageChange} />
        {children}
        {idleSlot}
      </div>
    </TenantProvider>
  );
}
