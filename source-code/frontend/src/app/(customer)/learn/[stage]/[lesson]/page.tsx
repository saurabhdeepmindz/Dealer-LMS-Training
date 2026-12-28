/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/app/(customer)/learn/[stage]/[lesson]/page.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-FE-01
 * @story US-CUS03-009
 * @contract none
 * @slice 9  @action new  @kind route
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

import { Suspense } from 'react';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { LessonTipPage } from '@/features/programme';
import { ROUTES } from '@/constants/addressMap';

/**
 * Class RTM: ST-CUS03-009-FE-01 | US-CUS03-009 | none | criteria AC-SEC-CUS-06-01
 * @class LessonTipRoute
 * @owasp A01 AC-SEC-CUS-06-01
 * Control (A01): A lesson of a stage not unlocked shows the home screen with no tip text [Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2]
 * In plain words: A thin route: it reads the stage and the lesson from the address and renders one feature component inside the customer shell. It holds no logic; the lesson is read, and a
 * refusal of the server (403, 404) is shown as the home screen with no tip text, inside LessonTipPage (useLesson).
 * @dependencies LessonTipPage (ST-CUS03-009-FE-02); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
type Params = Promise<{ stage: string; lesson: string }>;

export default function LessonTipRoute({ params }: { params: Params }) {
  return (
    <Suspense fallback={<div className="cx-app" aria-busy="true" />}>
      <LessonTipContent params={params} />
    </Suspense>
  );
}

async function LessonTipContent({ params }: { params: Params }) {
  const { stage, lesson } = await params;
  return (
    <CustomerShell backHref={ROUTES.home}>
      <LessonTipPage stageId={stage} lessonId={lesson} />
    </CustomerShell>
  );
}
