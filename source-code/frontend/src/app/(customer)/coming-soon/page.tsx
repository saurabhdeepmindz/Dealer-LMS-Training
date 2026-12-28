/**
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
