'use client';

/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useStageCompletion.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-011-FE-05
 * @story US-CUS03-011
 * @contract API-PRG-06
 * @slice 11  @action new  @kind hook
 * @hf HF-CUS-08-stage-complete.html  (states: awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead)
 */
import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { ApiError } from '@/lib/api-client';
import { programmeKeys, keyText } from '@/features/programme/hooks/programme.keys';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import { StageCompletionClient, type CompletionRead, type StageCompletion } from '@/features/programme/services/stage-completion.service';

const REFUSED: readonly number[] = [403, 404, 422];

/** The loader of API-PRG-06. A stage that is not complete, locked or unknown is a result (the screen goes home), never taken for a lost session. */
export function stageCompletionLoader(stageId: string, client: Pick<StageCompletionClient, 'getCompletion'> = new StageCompletionClient(), onLost?: () => void): ReadLoader<CompletionRead> {
  const read = async (): Promise<CompletionRead> => {
    try {
      return await client.getCompletion(stageId);
    } catch (e) {
      if (e instanceof ApiError && REFUSED.includes(e.status)) return { kind: 'not-complete' };
      throw e;
    }
  };
  return new ReadLoader(read, onLost, keyText(programmeKeys.stageCompletion(stageId)));
}

export interface StageCompletionState {
  readonly status: 'loading' | 'ready' | 'error';
  readonly summary: StageCompletion | undefined;
  readonly notComplete: boolean;
  readonly reload: () => Promise<void>;
}

/**
 * Class RTM: ST-CUS03-011-FE-05 | US-CUS03-011 | API-PRG-06 | criteria none of its own (platform controls apply)
 * @class useStageCompletion
 * In plain words: Loads or sends data for the screen and hands the result to the component.
 * @dependencies StageCompletionClient.getCompletion (ST-CUS03-011-FE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useStageCompletion(stageId: string, loader?: ReadLoader<CompletionRead>): StageCompletionState {
  const l = useMemo(() => loader ?? stageCompletionLoader(stageId), [loader, stageId]);
  const state = useSyncExternalStore(l.subscribe, l.snapshot, l.snapshot);
  useEffect(() => {
    void l.load();
    return () => l.clear();
  }, [l]);
  const read = state.data;
  return { status: state.status, summary: read?.kind === 'summary' ? read.summary : undefined, notComplete: read?.kind === 'not-complete', reload: () => l.reload() };
}
