/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/app/(customer)/learn/[stage]/complete/page.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-011-FE-01
 * @story US-CUS03-011
 * @contract none
 * @hf HF-CUS-08-stage-complete.html
 */
import { Suspense } from 'react';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { StageCompletePage } from '@/features/programme';
import { ROUTES } from '@/constants/addressMap';

/**
 * Class RTM: ST-CUS03-011-FE-01 | US-CUS03-011 | none | criteria none of its own (platform controls apply)
 * @class StageCompleteRoute
 * In plain words: A thin route: it reads the stage from the address and renders one feature component inside the customer shell. It holds no logic.
 * @dependencies StageCompletePage (ST-CUS03-011-FE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
type Params = Promise<{ stage: string }>;

export default function StageCompleteRoute({ params }: { params: Params }) {
  return (
    <Suspense fallback={<div className="cx-app" aria-busy="true" />}>
      <StageCompleteContent params={params} />
    </Suspense>
  );
}

async function StageCompleteContent({ params }: { params: Params }) {
  const { stage } = await params;
  return (
    <CustomerShell backHref={ROUTES.home}>
      <StageCompletePage stageId={stage} />
    </CustomerShell>
  );
}
