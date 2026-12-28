/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageList/StageList.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-03
 * @story US-CUS03-008
 * @contract API-PRG-01
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
'use client';

import { useState, type ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { StageItem } from '@/features/programme/types/programme.types';
import { StageCard } from '@/features/programme/components/StageCard';
import { StageRow } from '@/features/programme/components/StageRow';

export interface StageListProps {
  readonly items: readonly StageItem[];
  readonly store?: LanguageStore;
  readonly onLocked?: (item: StageItem) => void;
  /** Starting state of the two fold buttons (used by tests and stories; the screen starts folded). */
  readonly initialShowDone?: boolean;
  readonly initialShowAll?: boolean;
}

/** More stages than this fold the finished ones (CUS-49). */
export const FOLD_AFTER = 4;
const SHOWN_COMING = 3;
const COLUMN = { display: 'flex', flexDirection: 'column', gap: '12px' } as const;

export interface FoldLayout {
  readonly done: readonly StageItem[];
  readonly next: StageItem | undefined;
  readonly coming: readonly StageItem[];
  readonly shown: readonly StageItem[];
  readonly more: boolean;
}

/** Which stages are finished, which one is next, which come later and how many of those are shown. */
export function foldLayout(items: readonly StageItem[], _showDone: boolean, showAll: boolean): FoldLayout {
  const done = items.filter((i) => i.state === 'done');
  const next = items.find((i) => i.state === 'open');
  const coming = items.filter((i) => i.state === 'locked');
  return { done, next, coming, shown: showAll ? coming : coming.slice(0, SHOWN_COMING), more: coming.length > SHOWN_COMING };
}

/**
 * Class RTM: ST-CUS03-008-FE-03 | US-CUS03-008 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class StageList
 * In plain words: Draws the stages of the home screen (CUS-05, CUS-49). Four stages or fewer are cards in the order given; with more, the finished ones fold into one line, the next stage is a full card and the later stages are short rows.
 * @dependencies StageCard (ST-CUS03-008-FE-04), StageRow (ST-CUS03-008-FE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function StageList({ items, store = languageStore, onLocked, initialShowDone = false, initialShowAll = false }: StageListProps): ReactElement | null {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const [showDone, setShowDone] = useState(initialShowDone);
  const [showAll, setShowAll] = useState(initialShowAll);
  if (items.length === 0) return null;
  if (items.length <= FOLD_AFTER) {
    return <div style={COLUMN}>{items.map((i) => <StageCard key={i.stageId} item={i} store={store} onLocked={onLocked} />)}</div>;
  }
  const f = foldLayout(items, showDone, showAll);
  const row = (i: StageItem) => <StageRow key={i.stageId} item={i} store={store} />;
  return (
    <div style={COLUMN}>
      {f.done.length > 0 ? (
        <div>
          <button type="button" className="cx-link sdone" aria-expanded={showDone} onClick={() => setShowDone(!showDone)}>{showDone ? '▾ ' : '▸ '}{t('home.fold.done', { done: f.done.length, total: items.length })}</button>
          {showDone ? <div className="cb-stack">{f.done.map(row)}</div> : null}
        </div>
      ) : null}
      {f.next ? <div><div className="cx-eyebrow">{t('home.fold.next')}</div><StageCard item={f.next} store={store} onLocked={onLocked} /></div> : null}
      {f.coming.length > 0 ? (
        <div>
          <div className="cx-eyebrow">{t('home.fold.coming', { count: f.coming.length })}</div>
          <div className="cb-stack">{f.shown.map(row)}</div>
          {f.more ? <button type="button" className="cx-link sall" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>{showAll ? t('home.fold.showFewer') : t('home.fold.showAll', { count: f.coming.length })}</button> : null}
        </div>
      ) : null}
    </div>
  );
}
