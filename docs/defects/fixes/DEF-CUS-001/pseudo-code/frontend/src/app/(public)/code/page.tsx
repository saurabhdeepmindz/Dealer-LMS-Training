/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/code/page.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-010-FE-01
 * @story US-CUS01-010
 * @contract none
 * @slice 10  @action new  @kind route
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

/**
 * Class RTM: ST-CUS01-010-FE-01 | US-CUS01-010 | none | criteria none of its own (platform controls apply)
 * @class CodeRoute
 * In plain words: A thin route: it reads the address and renders one feature component. It holds no logic.
 * @dependencies CodePage (ST-CUS01-010-FE-02); CustomerShell (ST-CUS01-007-FE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function CodeRoute(): unknown {

  /**
   * @story US-CUS01-010  @contract none  @subtask ST-CUS01-010-FE-01
   * In plain words: opens the code screen
   * @dependencies CodePage (ST-CUS01-010-FE-02); CustomerShell (ST-CUS01-007-FE-15)
   */
  function render(): void {
    // TODO: Render CodePage inside CustomerShell. No logic here (F1).
  }
}

<mark class="fix">// @fix DEF-CUS-001
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/code/page.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-010-FE-01
 * @story US-CUS01-010
 * @contract none
 * @slice 10  @action new  @kind route
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

<mark class="fix">// @fix DEF-CUS-001
import { Suspense } from 'react';
</mark>
import { CustomerShell } from '@/components/layout/CustomerShell';
import { ROUTES, routeWith } from '@/constants/addressMap';
import { CodePage } from '@/features/auth';
import { one } from '@/lib/search-param';

type Search = Promise<Record<string, string | string[] | undefined>>;

/**
 * Class RTM: ST-CUS01-010-FE-01 | US-CUS01-010 | none | criteria none of its own (platform controls apply)
 * @class CodeRoute
 * In plain words: A thin route: it reads the address and renders one feature component. It holds no logic.
 * @dependencies CodePage (ST-CUS01-010-FE-02); CustomerShell (ST-CUS01-007-FE-15)
 */
<mark class="fix">// @fix DEF-CUS-001
<del>export default async function CodeRoute({ searchParams }: { searchParams: Search }) {</del>
export default function CodeRoute({ searchParams }: { searchParams: Search }) {
  return (
    <Suspense fallback={<div className="cx-app" aria-busy="true" />}>
      <CodeContent searchParams={searchParams} />
    </Suspense>
  );
}

/** Reads the address values of the request; inside <Suspense> so that the route can be built. */
async function CodeContent({ searchParams }: { searchParams: Search }) {
</mark>
  const { dealerToken, lang } = await searchParams;
  return (
    <CustomerShell backHref={routeWith(ROUTES.register, { dealerToken: one(dealerToken), lang: one(lang) })}>
      <CodePage dealerToken={one(dealerToken)} lang={one(lang)} />
    </CustomerShell>
  );
}

</mark>
