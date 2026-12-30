/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/NextStepAction/NextStepAction.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-06
 * @story US-CUS03-008
 * @contract none
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
'use client';

import { AppLink } from '@/components/ui/AppLink';
import type { ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { NextStepView } from '@/features/programme/types/programme.types';

export interface NextStepActionProps {
  readonly next: NextStepView;
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS03-008-FE-06 | US-CUS03-008 | none | criteria none of its own (platform controls apply)
 * @class NextStepAction
 * In plain words: Draws the buttons of the action bar of the screen (CUS-05 main; CUS-05 all stages done). All text comes from UseText. The primary button links to the next
 * lesson address taken from the server answer (the screen never builds an id); when all stages are done the certificate button and 'Take the quiz again' show.
 * @dependencies none (can start at once)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function NextStepAction({ next, store = languageStore }: NextStepActionProps): ReactElement | null {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  if (next.kind === 'none') return null;
  if (next.kind === 'finished') {
    return (
      <>
        <AppLink className="cx-btn" href={next.certificateHref}>{t('home.next.certificate')}</AppLink>
        <AppLink className="cx-btn sec" href={next.quizHref}>{t('home.next.quizAgain')}</AppLink>
      </>
    );
  }
  const label = next.kind === 'stage' ? t('home.next.open', { stage: next.stageName }) : t(next.mode === 'start' ? 'home.next.start' : 'home.next.continue', { lesson: next.lessonName });
  return <AppLink className="cx-btn" href={next.href}>{label}</AppLink>;
}
