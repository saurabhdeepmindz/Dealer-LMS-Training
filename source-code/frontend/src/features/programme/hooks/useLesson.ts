/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useLesson.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-FE-07
 * @story US-CUS03-009
 * @contract API-PRG-03
 * @slice 9  @action new  @kind hook
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

'use client';

import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { ApiError } from '@/lib/api-client';
import { programmeKeys, keyText } from '@/features/programme/hooks/programme.keys';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import { LessonClient, type LessonOptions, type LessonView } from '@/features/programme/services/lesson.service';

/** What a lesson read gives: the lesson, or a refusal (a locked stage, an unknown lesson or a badly written id; the page shows the home screen and no tip text). */
export type LessonRead = { readonly kind: 'lesson'; readonly lesson: LessonView } | { readonly kind: 'refused' };
export interface LessonParams extends LessonOptions { readonly lessonId: string }

const REFUSED: readonly number[] = [403, 404, 422];

/** The key of one lesson read: the lesson, the model and, when given, the language, so another model or language is another read. */
export function lessonReadKey(p: LessonParams): string {
  const base = programmeKeys.lesson(p.lessonId, p.modelId);
  return keyText(p.language ? [...base, p.language] : base);
}

/** The loader of API-PRG-03 with its key. A refusal of the server is a result, not an error, and is never taken for a lost session. */
export function lessonLoader(client: Pick<LessonClient, 'getLesson'> = new LessonClient(), params: LessonParams, onLost?: () => void): ReadLoader<LessonRead> {
  const { lessonId, ...options } = params;
  const read = async (): Promise<LessonRead> => {
    try {
      return { kind: 'lesson', lesson: await client.getLesson(lessonId, options) };
    } catch (e) {
      if (e instanceof ApiError && REFUSED.includes(e.status)) return { kind: 'refused' };
      throw e;
    }
  };
  return new ReadLoader(read, onLost, lessonReadKey(params));
}

export interface LessonReadState {
  readonly status: 'loading' | 'ready' | 'error';
  readonly lesson: LessonView | undefined;
  readonly refused: boolean;
  readonly error: Error | undefined;
  readonly reload: () => Promise<void>;
}

/**
 * Class RTM: ST-CUS03-009-FE-07 | US-CUS03-009 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class useLesson
 * In plain words: Loads or sends data for the screen and hands the result to the component. It reads the lesson through LessonClient with the key from programmeKeys and gives
 * the data, the loading state, the refusal and the error; a 401 goes to the session-expired handler; nothing is kept after the screen is left. Another model or language is another read.
 * @dependencies LessonClient.getLesson (ST-CUS03-009-FE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useLesson(params: LessonParams, loader?: ReadLoader<LessonRead>): LessonReadState {
  const key = lessonReadKey(params);
  const l = useMemo(() => loader ?? lessonLoader(undefined, params), [loader, key]); // eslint-disable-line react-hooks/exhaustive-deps
  const state = useSyncExternalStore(l.subscribe, l.snapshot, l.snapshot);
  useEffect(() => {
    void l.load();
    return () => l.clear();
  }, [l]);
  const read = state.data;
  return { status: state.status, lesson: read?.kind === 'lesson' ? read.lesson : undefined, refused: read?.kind === 'refused', error: state.error, reload: () => l.reload() };
}
