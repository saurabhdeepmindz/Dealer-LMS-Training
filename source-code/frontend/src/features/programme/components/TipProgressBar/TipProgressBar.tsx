/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/TipProgressBar/TipProgressBar.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-FE-04
 * @story US-CUS03-009
 * @contract none
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

'use client';

import type { ReactElement, ReactNode } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';

/** What the bar knows of each tip: seen, skipped, or not seen yet. */
export type BarState = 'seen' | 'skipped' | 'todo';

export interface TipProgressBarProps {
  /** The position of the current tip, counted from 1. */
  readonly current: number;
  /** The state of each tip in order; its length is the number of tips. */
  readonly states: readonly BarState[];
  /** The left part of the heading line; the 'Safety tips' label when none is given. */
  readonly lead?: ReactNode;
  /** False when the screen draws the heading line itself (the Education screen puts its model picker in it); the bar is drawn alone. */
  readonly showHeading?: boolean;
  readonly store?: LanguageStore;
}

export interface BarSegment { readonly className: string; readonly label: string }

/** The class (the colour) and the text label of each segment: the current tip is on, then seen, skip or none. */
export function barSegments(current: number, states: readonly BarState[]): BarSegment[] {
  return states.map((state, i) => {
    if (i + 1 === current) return { className: 'on', label: 'lesson.state.current' };
    if (state === 'seen') return { className: 'seen', label: 'lesson.state.seen' };
    if (state === 'skipped') return { className: 'skip', label: 'lesson.state.skipped' };
    return { className: '', label: 'lesson.state.todo' };
  });
}

/**
 * Class RTM: ST-CUS03-009-FE-04 | US-CUS03-009 | none | criteria none of its own (platform controls apply)
 * @class TipProgressBar
 * In plain words: Draws cx-hd and cx-seg of the screen (CUS-06 main; CUS-07 main). All text comes from UseText. A segment for each tip: the current tip red, tips seen pink, tips skipped amber,
 * and each colour also has a text label (read by a screen reader), so colour is not the only signal. The counter reads 'Tip N of M'.
 * @dependencies UseText.useText (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function TipProgressBar({ current, states, lead, showHeading = true, store = languageStore }: TipProgressBarProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const total = states.length;
  const counter = t('lesson.tipOf', { current, total });
  return (
    <>
      {showHeading ? (
        <div className="cx-hd">
          {lead ?? <b>{t('lesson.safetyTips')}</b>}
          <span>{counter}</span>
        </div>
      ) : null}
      <div className="cx-seg" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current} aria-valuetext={counter}>
        {barSegments(current, states).map((seg, i) => (
          <i key={i} className={seg.className} title={t(seg.label)}><span className="sr-only">{t(seg.label)}</span></i>
        ))}
      </div>
    </>
  );
}
