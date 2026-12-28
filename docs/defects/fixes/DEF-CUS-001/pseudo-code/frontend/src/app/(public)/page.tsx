/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/page.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-007-FE-01
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action replace  @kind route
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-01 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class WelcomeRoute
 * In plain words: A thin route: it reads the address and renders one feature component. It holds no logic.
 * @dependencies WelcomePage.render (ST-CUS01-007-FE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function WelcomeRoute(): unknown {

  /**
   * @story US-CUS01-007  @contract none  @subtask ST-CUS01-007-FE-01
   * In plain words: read dealerToken and lang from the URL (never from storage), render WelcomePage inside CustomerShell. A route holds no logic (F1).
   * @dependencies WelcomePage.render (ST-CUS01-007-FE-02)
   */
  function render(): void {
    // TODO: Read dealerToken and lang from the URL (never from storage), render WelcomePage inside
    //       CustomerShell. A route holds no logic (F1).
  }
}

<mark class="fix">// @fix DEF-CUS-001
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/page.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-01
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action replace  @kind route
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

<mark class="fix">// @fix DEF-CUS-001
import { Suspense } from 'react';
</mark>
import { CustomerShell } from '@/components/layout/CustomerShell';
import { WelcomePage } from '@/features/auth';
import { one } from '@/lib/search-param';

type Search = Promise<Record<string, string | string[] | undefined>>;

/**
 * Class RTM: ST-CUS01-007-FE-01 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class WelcomeRoute
 * In plain words: A thin route: it reads the address and renders one feature component. It holds no logic.
 * @dependencies WelcomePage.render (ST-CUS01-007-FE-02)
 */
<mark class="fix">// @fix DEF-CUS-001
<del>export default async function WelcomeRoute({ searchParams }: { searchParams: Search }) {</del>
export default function WelcomeRoute({ searchParams }: { searchParams: Search }) {
  return (
    <Suspense fallback={<div className="cx-app" aria-busy="true" />}>
      <WelcomeContent searchParams={searchParams} />
    </Suspense>
  );
}

/** Reads the address values of the request; inside <Suspense> so that the route can be built. */
async function WelcomeContent({ searchParams }: { searchParams: Search }) {
</mark>
  const { dealerToken, lang } = await searchParams;
  return (
    <CustomerShell>
      <WelcomePage dealerToken={one(dealerToken)} lang={one(lang)} />
    </CustomerShell>
  );
}

</mark>
