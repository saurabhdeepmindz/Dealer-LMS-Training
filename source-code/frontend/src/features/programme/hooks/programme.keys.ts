/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/programme.keys.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-10
 * @story US-CUS03-008
 * @contract none
 * @slice 8  @action new  @kind hook
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */

export type QueryKey = readonly string[];

const ROOT = 'programme';

/**
 * Class RTM: ST-CUS03-008-FE-10 | US-CUS03-008 | none | criteria none of its own (platform controls apply)
 * @class programmeKeys
 * In plain words: Loads or sends data for the screen and hands the result to the component. It names the cached reads of the programme feature: the root, the programme, the
 * progress and one lesson with its vehicle model. Every key starts with the root, so one call can clear the whole feature when the session ends.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export const programmeKeys = {
  /** The root key of the programme feature. */
  all: (): QueryKey => [ROOT],
  /** The root plus 'programme'. */
  programme: (language?: string): QueryKey => (language ? [ROOT, 'programme', language] : [ROOT, 'programme']),
  /** The root plus 'progress'. */
  progress: (language?: string): QueryKey => (language ? [ROOT, 'progress', language] : [ROOT, 'progress']),
  /** The root plus 'lesson', the lesson id and the model id (empty when no model is chosen). */
  lesson: (lessonId: string, modelId?: string): QueryKey => [ROOT, 'lesson', lessonId, modelId ?? ''],
  /** The root plus 'vehicle-models' and the search text (empty when there is none). */
  vehicleModels: (search?: string): QueryKey => [ROOT, 'vehicle-models', search ?? ''],
  /** The root plus 'stage-completion' and the stage id. */
  stageCompletion: (stageId: string): QueryKey => [ROOT, 'stage-completion', stageId],
} as const;

/** One text for a key (the parts are written as a list, so an id that holds a separator cannot join two keys). */
export function keyText(key: QueryKey): string {
  return JSON.stringify(key);
}

/**
 * A saved tip changes the progress, the next lesson and what is complete. What was read before is forgotten, so that no screen
 * acts on it. What a screen shows right now stays.
 */
export function forgetAfterSave(client: { removeQueries(filters: { queryKey: QueryKey; type: 'inactive' }): void }): void {
  for (const part of ['progress', 'lesson', 'stage-completion']) client.removeQueries({ queryKey: [ROOT, part], type: 'inactive' });
}
