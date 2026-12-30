/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageRow/StageRow.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-05
 * @story US-CUS03-008
 * @contract none
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
'use client';

import { AppLink } from '@/components/ui/AppLink';
import type { ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { StageItem } from '@/features/programme/types/programme.types';
import { LockIcon } from '@/features/programme/utils/stage-icons';

export interface StageRowProps {
  readonly item: StageItem;
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS03-008-FE-05 | US-CUS03-008 | none | criteria none of its own (platform controls apply)
 * @class StageRow
 * In plain words: Draws cx-stage-row of the screen (CUS-49 many stages). All text comes from UseText. It shows the number, the name, the number of parts and the state (Done, Open now,
 * Locked) as text as well as a sign; an open or done row links to its lesson, a locked row is a plain block with no address.
 * @dependencies none (can start at once)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function StageRow({ item, store = languageStore }: StageRowProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const locked = item.state === 'locked';
  const body = (
    <>
      <span className={item.state === 'done' ? 'n ok' : 'n'}>{item.state === 'done' ? '✓' : item.number}</span>
      <span className="g">{OutputEncoder.encode(item.name)}</span>
      <small>{t(item.parts.length === 1 ? 'home.parts.one' : 'home.parts.many', { count: item.parts.length })}</small>
      {locked ? <LockIcon size={18} /> : null}
      <span className="sr-only">{t(`home.state.${item.state}`)}</span>
    </>
  );
  if (locked || !item.href) return <div className="cx-stage-row">{body}</div>;
  return <AppLink className="cx-stage-row" href={item.href}>{body}</AppLink>;
}
