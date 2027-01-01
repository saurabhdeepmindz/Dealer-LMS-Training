/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useSaveTip.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-FE-08
 * @story US-CUS03-009
 * @contract API-PRG-04 (client ProgressApi of EPIC-CUS-02)
 * @slice 9  @action new  @kind hook
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

'use client';

import { useState } from 'react';
import type { QueryClient } from '@tanstack/react-query';
import { useStore } from 'zustand';
import { createStore } from 'zustand/vanilla';
import { readsCurrent } from '@/lib/reads-current';
import { getQueryClient, sendThroughCache } from '@/lib/query-client';
import { useQueryCache } from '@/lib/use-query-cache';
import { forgetAfterSave } from '@/features/programme/hooks/programme.keys';
// @fix DEF-CUS-039
import { appQueue } from '@/features/programme/hooks/useOfflineQueue';
import { ProgressApi, type SaveOutcome } from '@/features/programme/services/progress.service';

export type TipSaveState = 'seen' | 'skipped';

/** The save of a tip, sent through the query cache as a mutation. */
export function savedThroughCache(client: QueryClient, api: Pick<ProgressApi, 'save'> = new ProgressApi(undefined, appQueue(client))): Pick<ProgressApi, 'save'> {
  return { save: (lessonId, body) => sendThroughCache(client, ['programme', 'save-tip'], () => api.save(lessonId, body)) };
}

/**
 * One save at a time, apart from React. A call while a save is on its way gets the answer of that save and sends nothing (a double tap saves one tip), a retry after a lost
 * network carries the same key (ProgressApi keeps the key of the action until it has an answer), and the progress is read again (`onSaved`) only after a save that reached the server.
 */
export class TipSaver {
  private inFlight: Promise<SaveOutcome> | null = null;
  readonly state = readsCurrent(createStore<{ readonly saving: boolean }>(() => ({ saving: false })));

  constructor(private readonly api: Pick<ProgressApi, 'save'> = savedThroughCache(getQueryClient()), private readonly onSaved?: () => void) {}

  get pending(): boolean {
    return this.inFlight !== null;
  }

  snapshot = (): boolean => this.inFlight !== null;

  subscribe = (fn: () => void): (() => void) => this.state.subscribe(() => fn());

  /** TipSaver.save: saves the tip as seen or skipped (API-PRG-04); a second call while one is on its way gets the first answer. */
  save(lessonId: string, tipIndex: number, state: TipSaveState): Promise<SaveOutcome> {
    if (this.inFlight) return this.inFlight;
    const run = this.run(lessonId, tipIndex, state);
    this.inFlight = run;
    this.tell();
    return run;
  }

  private async run(lessonId: string, tipIndex: number, state: TipSaveState): Promise<SaveOutcome> {
    try {
      const out = await this.api.save(lessonId, { state, tipIndex });
      if (out.kind === 'saved') this.onSaved?.();
      return out;
    } finally {
      this.inFlight = null;
      this.tell();
    }
  }

  private tell(): void {
    this.state.setState({ saving: this.pending });
  }
}

export interface TipSave {
  readonly save: (lessonId: string, tipIndex: number, state: TipSaveState) => Promise<SaveOutcome>;
  readonly saving: boolean;
}

/**
 * Class RTM: ST-CUS03-009-FE-08 | US-CUS03-009 | API-PRG-04 (client ProgressApi of EPIC-CUS-02) | criteria none of its own (platform controls apply)
 * @class useSaveTip
 * In plain words: Loads or sends data for the screen and hands the result to the component. It saves a tip as seen or skipped through ProgressApi (the answer queue keeps the
 * save when the network is lost), one save at a time with one key for the action, and tells the screen to read the progress again after a save that reached the server.
 * @dependencies ProgressApi.save (ST-CUS02-011-FE-04); OfflineAnswerQueue (ST-CUS02-011-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useSaveTip(api?: Pick<ProgressApi, 'save'>, onSaved?: () => void): TipSave {
  const client = useQueryCache();
  const [saver] = useState(() => new TipSaver(api ?? savedThroughCache(client), () => { forgetAfterSave(client); onSaved?.(); }));
  const saving = useStore(saver.state, (s) => s.saving);
  return { save: (lessonId, tipIndex, state) => saver.save(lessonId, tipIndex, state), saving };
}
