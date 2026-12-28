/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/GeneralTipsNotice/GeneralTipsNotice.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-010-FE-05
 * @story US-CUS03-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */

'use client';

import type { ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { InfoIcon } from '@/features/programme/utils/tip-icons';

export interface GeneralTipsNoticeProps {
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS03-010-FE-05 | US-CUS03-010 | none | criteria none of its own (platform controls apply)
 * @class GeneralTipsNotice
 * In plain words: Draws cx-alert info and cx-note of the screen (CUS-07 model not covered, general tips). All text comes from UseText: 'We do not have tips for your model yet.', the line that
 * general tips follow and the label 'General tips.'; the number of covered models is the tenant's and is not written in the text.
 * @dependencies none (can start at once)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function GeneralTipsNotice({ store = languageStore }: GeneralTipsNoticeProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  return (
    <>
      <div className="cx-alert info">
        <InfoIcon />
        <div><strong>{t('vehicle.general.title')}</strong><br />{t('vehicle.general.body')}</div>
      </div>
      <p className="cx-note">{t('vehicle.general.label')}</p>
    </>
  );
}
