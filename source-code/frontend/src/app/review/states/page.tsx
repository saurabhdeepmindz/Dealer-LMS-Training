/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/review/states/page.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-010-FE-01
 * @story US-CUS02-010
 * @contract none
 * @slice 10  @action new  @kind route
 * @hf HF-CUS-23-error-offline-empty-and-slow-network-sta.html  (states: main, each-card-is-a-state-of-a-real-screen)
 */
import { notFound } from 'next/navigation';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { StateReview } from '@/components/shared/StateReview';
import { ROUTES } from '@/constants/addressMap';

/**
 * Class RTM: ST-CUS02-010-FE-01 | US-CUS02-010 | none | criteria none of its own (platform controls apply)
 * @class StateReviewRoute
 * In plain words: A thin route. Review build only (REVIEW_BUILD=true): shows each card once; in the customer build it answers not found.
 * @dependencies StateMessage (ST-CUS02-010-FE-02)
 */
export default function StateReviewRoute() {
  if (process.env.REVIEW_BUILD !== 'true') notFound();
  return (
    <CustomerShell backHref={ROUTES.home}>
      <StateReview />
    </CustomerShell>
  );
}
