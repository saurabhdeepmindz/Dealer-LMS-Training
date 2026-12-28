/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/consent/page.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-009-FE-01
 * @story US-CUS01-009
 * @contract none
 * @slice 9  @action new  @kind route
 * @hf HF-CUS-03-consent.html  (states: main, hindi-text, full-text-failed-to-load)
 */

import { Suspense } from 'react';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { ROUTES, routeWith } from '@/constants/addressMap';
import { ConsentPage } from '@/features/auth';
import { one } from '@/lib/search-param';

type Search = Promise<Record<string, string | string[] | undefined>>;

/**
 * Class RTM: ST-CUS01-009-FE-01 | US-CUS01-009 | none | criteria none of its own (platform controls apply)
 * @class ConsentRoute
 * In plain words: A thin route: it reads the address and renders one feature component. It holds no logic.
 * @dependencies ConsentPage (ST-CUS01-009-FE-02); CustomerShell (ST-CUS01-007-FE-15)
 */
export default function ConsentRoute({ searchParams }: { searchParams: Search }) {
  return (
    <Suspense fallback={<div className="cx-app" aria-busy="true" />}>
      <ConsentContent searchParams={searchParams} />
    </Suspense>
  );
}

/** Reads the address values of the request; inside <Suspense> so that the route can be built. */
async function ConsentContent({ searchParams }: { searchParams: Search }) {
  const { dealerToken, lang } = await searchParams;
  return (
    <CustomerShell backHref={routeWith(ROUTES.register, { dealerToken: one(dealerToken), lang: one(lang) })}>
      <ConsentPage dealerToken={one(dealerToken)} lang={one(lang)} />
    </CustomerShell>
  );
}
