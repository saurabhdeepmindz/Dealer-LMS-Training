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

import { keepPreviousData } from '@tanstack/react-query';
import { programmeKeys } from '@/features/programme/hooks/programme.keys';
import { useRead, withSessionCheck, type Read, type ReadOptions } from '@/features/programme/hooks/useProgramme';
import { ProgressApi, type ProgressView } from '@/features/programme/services/progress.service';

/** The read of API-PRG-02 (ProgressApi of EPIC-CUS-02). Home and Menu share what is read. */
export function progressQuery(api: Pick<ProgressApi, 'read'> = new ProgressApi(), onLost?: () => void, language?: string): ReadOptions<ProgressView> {
  return { queryKey: programmeKeys.progress(language), queryFn: withSessionCheck(() => api.read(), onLost), placeholderData: keepPreviousData };
}

export interface ProgressRead {
  readonly status: Read<ProgressView>['status'];
  readonly progress: ProgressView | undefined;
  readonly error: Error | undefined;
  readonly reload: () => Promise<void>;
}

/**
 * Class RTM: ST-CUS03-008-FE-09 | US-CUS03-008 | API-PRG-02 | criteria none of its own (platform controls apply)
 * @class useProgress
 * In plain words: Loads or sends data for the screen and hands the result to the component. It reads the progress through ProgressApi with the key from programmeKeys and gives
 * the data, the loading state and the error; a 401 goes to the session-expired handler; what may be kept is in the query cache until the session ends.
 * @dependencies ProgressApi.read (ST-CUS02-011-FE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useProgress(options?: ReadOptions<ProgressView>, language?: string): ProgressRead {
  const read = useRead(options ?? progressQuery(undefined, undefined, language));
  return { status: read.status, progress: read.data, error: read.error, reload: read.reload };
}
