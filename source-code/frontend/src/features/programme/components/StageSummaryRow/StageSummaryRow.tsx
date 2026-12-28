'use client';

/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageSummaryRow/StageSummaryRow.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-011-FE-03
 * @story US-CUS03-011
 * @contract none
 * @slice 11  @action new  @kind component
 * @hf HF-CUS-08-stage-complete.html  (states: awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead)
 */
import type { ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { StageState } from '@/features/programme/services/stage-completion.service';
import { LockIcon } from '@/features/programme/utils/stage-icons';

export interface StageSummaryRowProps {
  readonly number: number;
  readonly name: string;
  readonly state: StageState;
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS03-011-FE-03 | US-CUS03-011 | none | criteria none of its own (platform controls apply)
 * @class StageSummaryRow
 * In plain words: Draws CUS-08 Awareness; CUS-08 Education of the screen (CUS-08 Assessment; CUS-08 Awareness; CUS-08 Education). All text comes from UseText.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function StageSummaryRow({ number, name, state, store = languageStore }: StageSummaryRowProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  return (
    <div className="cx-stage-row" data-s={state === 'open' ? 'row56 now' : 'row56'}>
      <span className={state === 'done' ? 'n ok' : 'n'} data-s={state === 'open' ? 'ncur' : undefined}>
        {state === 'done' ? (
          <svg className="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
        ) : number}
      </span>
      <span className="g" data-s="fs16">{OutputEncoder.encode(name)}</span>
      <small data-s={`st-${state}`}>{t(`stage.state.${state}`)}</small>
      {state === 'locked' ? <LockIcon size={16} /> : null}
    </div>
  );
}
