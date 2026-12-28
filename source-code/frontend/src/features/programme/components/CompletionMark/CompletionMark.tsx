'use client';

/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/CompletionMark/CompletionMark.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-011-FE-04
 * @story US-CUS03-011
 * @contract none
 * @slice 11  @action new  @kind component
 * @hf HF-CUS-08-stage-complete.html  (states: awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead)
 */
import type { ReactElement, ReactNode } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';

export interface CompletionMarkProps {
  readonly order: number;
  /** The seen tips of the stage; left out on the Assessment result, which has no tip count. */
  readonly tips?: { readonly seen: number; readonly total: number; readonly stageName: string };
  /** What stands between the heading and the mark: the guide message. */
  readonly children?: ReactNode;
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS03-011-FE-04 | US-CUS03-011 | none | criteria none of its own (platform controls apply)
 * @class CompletionMark
 * In plain words: Draws CUS-08 Awareness of the screen (CUS-08 Assessment; CUS-08 Awareness; CUS-08 Education). All text comes from UseText.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function CompletionMark({ order, tips, children, store = languageStore }: CompletionMarkProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  return (
    <>
      <h1 className="cx-title">{t('stage.title', { order })}</h1>
      {children}
      {tips ? (
        <div className="cx-center" data-s="col g12">
          <span className="cx-big-check">
            <svg className="ic" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
          <p className="cx-sub">{OutputEncoder.encode(t(tips.seen === tips.total ? 'stage.tips.all' : 'stage.tips.some', { seen: tips.seen, total: tips.total, stage: tips.stageName }))}</p>
        </div>
      ) : null}
    </>
  );
}
