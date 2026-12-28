/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/OrderNote/OrderNote.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-07
 * @story US-CUS03-008
 * @contract none
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
'use client';

import type { ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';

export interface OrderNoteProps {
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS03-008-FE-07 | US-CUS03-008 | none | criteria none of its own (platform controls apply)
 * @class OrderNote
 * In plain words: Draws the cx-note of the screen (CUS-05 main). All text comes from UseText: 'Stages open in order.' in the language of the customer.
 * @dependencies UseText.useText (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function OrderNote({ store = languageStore }: OrderNoteProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  return <p className="cx-note">{t('home.order.note')}</p>;
}
