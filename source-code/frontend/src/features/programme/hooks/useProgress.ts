/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useProgress.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-09
 * @story US-CUS03-008
 * @contract API-PRG-02
 * @slice 8  @action new  @kind hook
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { programmeKeys, keyText } from '@/features/programme/hooks/programme.keys';
import { ReadLoader, type ReadState } from '@/features/programme/hooks/useProgramme';
import { ProgressApi, type ProgressView } from '@/features/programme/services/progress.service';

/** The loader of API-PRG-02 (ProgressApi of EPIC-CUS-02) with its key. */
export function progressLoader(api: Pick<ProgressApi, 'read'> = new ProgressApi(), onLost?: () => void): ReadLoader<ProgressView> {
  return new ReadLoader(() => api.read(), onLost, keyText(programmeKeys.progress()));
}

export interface ProgressRead {
  readonly status: ReadState<ProgressView>['status'];
  readonly progress: ProgressView | undefined;
  readonly error: Error | undefined;
  readonly reload: () => Promise<void>;
}

/**
 * Class RTM: ST-CUS03-008-FE-09 | US-CUS03-008 | API-PRG-02 | criteria none of its own (platform controls apply)
 * @class useProgress
 * In plain words: Loads or sends data for the screen and hands the result to the component. It reads the progress through ProgressApi with the key from programmeKeys and gives
 * the data, the loading state and the error; a 401 goes to the session-expired handler; nothing is kept after the screen is left.
 * @dependencies ProgressApi.read (ST-CUS02-011-FE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useProgress(loader?: ReadLoader<ProgressView>): ProgressRead {
  const ref = useRef<ReadLoader<ProgressView> | null>(null);
  ref.current ??= loader ?? progressLoader();
  const l = ref.current;
  const state = useSyncExternalStore(l.subscribe, l.snapshot, l.snapshot);
  useEffect(() => {
    void l.load();
    return () => l.clear();
  }, [l]);
  return { status: state.status, progress: state.data, error: state.error, reload: () => l.reload() };
}
