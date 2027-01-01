/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/TipActions/TipActions.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-FE-05
 * @story US-CUS03-009
 * @contract API-PRG-04
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

'use client';

import { useState, type ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';

export interface TipActionsProps {
  /** Saves the tip as seen and moves to the next tip (or finishes); given by the page. */
  readonly onContinue: () => Promise<unknown> | void;
  /** Saves the tip as skipped and moves to the next tip. */
  readonly onSkip: () => Promise<unknown> | void;
  /** True on the last tip: the primary button reads Finish. */
  readonly last?: boolean;
  /** True while a save is on its way (the buttons are shut); the component also shuts them itself after a tap. */
  readonly pending?: boolean;
  readonly store?: LanguageStore;
}

/**
 * One action at a time: a tap while another is on its way does nothing (a double tap, or a Skip tapped during a Continue), so one tip is saved and the screen moves one tip only.
 * The flag is set at once, not after the next draw, so two taps in one moment cannot both pass. A failed action opens the guard again and gives the failure to the caller.
 */
export class TapGuard {
  private active = false;

  get busy(): boolean {
    return this.active;
  }

  async run(action: () => Promise<unknown> | void): Promise<void> {
    if (this.active) return;
    this.active = true;
    try {
      await action();
    } finally {
      this.active = false;
    }
  }
}

/**
 * Class RTM: ST-CUS03-009-FE-05 | US-CUS03-009 | API-PRG-04 | criteria AC-US-CUS03-009-27
 * @class TipActions
 * @owasp A04 AC-SEC-CUS-06-05
 * Control (A04): A double tap on Continue saves one tip and moves one tip [Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)]
 * In plain words: Draws the buttons of the action bar of the screen (CUS-06 main; CUS-06 Hindi text; CUS-07 main). All text comes from UseText. Both buttons are shut after the first tap until the
 * answer arrives (TapGuard); useSaveTip keeps one key for the action, so a double tap saves one tip and the screen moves one tip only. The primary button reads Continue, or Finish on the last tip.
 * @dependencies useSaveTip (ST-CUS03-009-FE-08); OfflineAnswerQueue (ST-CUS02-011-FE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function TipActions({ onContinue, onSkip, last = false, pending = false, store = languageStore }: TipActionsProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  // @fix DEF-CUS-034: one guard for the life of the buttons, not read through a ref while drawing
  const [guard] = useState(() => new TapGuard());
  const [shut, setShut] = useState(false);
  const tap = (action: () => Promise<unknown> | void) => () => {
    setShut(true);
    guard.run(action).catch(() => undefined).finally(() => setShut(false));
  };
  const off = pending || shut;
  return (
    <>
      <button type="button" className="cx-btn" disabled={off} onClick={tap(onContinue)}>{t(last ? 'lesson.finish' : 'lesson.continue')}</button>
      <button type="button" className="cx-btn sec" disabled={off} onClick={tap(onSkip)}>{t('lesson.skip')}</button>
    </>
  );
}
