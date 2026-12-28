/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/app/(customer)/coming-soon/page.tsx
 * @lld-synced v0.1
 * @story   US-CUS03-011
 * @status  built
 * @hf none
 *
 * In plain words: the placeholder page of the parts a later release builds (/coming-soon?feature=quiz). It holds no logic.
 */
import { Suspense } from 'react';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { ComingSoon } from '@/components/shared/ComingSoon';
import { ROUTES } from '@/constants/addressMap';

type Search = Promise<{ feature?: string }>;

export default function ComingSoonRoute({ searchParams }: { searchParams: Search }) {
  return (
    <Suspense fallback={<div className="cx-app" aria-busy="true" />}>
      <ComingSoonContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ComingSoonContent({ searchParams }: { searchParams: Search }) {
  const { feature } = await searchParams;
  return (
    <CustomerShell backHref={ROUTES.home}>
      <ComingSoon feature={feature} />
    </CustomerShell>
  );
}
