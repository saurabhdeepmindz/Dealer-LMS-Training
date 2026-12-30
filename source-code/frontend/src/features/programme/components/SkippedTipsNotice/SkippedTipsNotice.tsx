/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/SkippedTipsNotice/SkippedTipsNotice.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-FE-06
 * @story US-CUS03-009
 * @contract none
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

'use client';

import { AppLink } from '@/components/ui/AppLink';
import type { ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { ROUTES } from '@/constants/addressMap';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { WarnIcon } from '@/features/programme/utils/tip-icons';

export interface SkippedTipsNoticeProps {
  /** The numbers of the skipped tips as the customer sees them (counted from 1). */
  readonly skipped: readonly number[];
  /** The name of the stage, from the tenant. */
  readonly stageName: string;
  readonly store?: LanguageStore;
}

export interface SkippedTipsActionsProps {
  readonly onGoBack: () => void;
  readonly store?: LanguageStore;
}

/** The skipped tip numbers in order, as one text: '2, 4'. */
export function skippedList(skipped: readonly number[]): string {
  return [...skipped].sort((a, b) => a - b).join(', ');
}

/**
 * Class RTM: ST-CUS03-009-FE-06 | US-CUS03-009 | none | criteria none of its own (platform controls apply)
 * @class SkippedTipsNotice
 * In plain words: Draws cx-alert warn and cx-note of the screen (CUS-06 skipped tips offered again). All text comes from UseText: 'You skipped 2 tips: 2, 4.', the question and the note that
 * the stage stays open. The buttons 'Go back to skipped tips' and 'Not now' are the content of the action bar (SkippedTipsActions).
 * @dependencies UseText.useText (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function SkippedTipsNotice({ skipped, stageName, store = languageStore }: SkippedTipsNoticeProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const one = skipped.length === 1;
  const list = skippedList(skipped);
  return (
    <>
      <div className="cx-alert warn">
        <WarnIcon />
        <div>
          <strong>{one ? t('lesson.skipped.leadOne', { list }) : t('lesson.skipped.lead', { count: skipped.length, list })}</strong> {t(one ? 'lesson.skipped.askOne' : 'lesson.skipped.ask')}
        </div>
      </div>
      <p className="cx-note">{t('lesson.skipped.stays', { stage: OutputEncoder.encode(stageName) })}</p>
    </>
  );
}

/** The buttons of the action bar of the notice: back to the first skipped tip, or leave for the home screen (the stage stays open). */
export function SkippedTipsActions({ onGoBack, store = languageStore }: SkippedTipsActionsProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  return (
    <>
      <button type="button" className="cx-btn" onClick={onGoBack}>{t('lesson.skipped.goBack')}</button>
      <AppLink className="cx-btn sec" href={ROUTES.home}>{t('lesson.skipped.notNow')}</AppLink>
    </>
  );
}
