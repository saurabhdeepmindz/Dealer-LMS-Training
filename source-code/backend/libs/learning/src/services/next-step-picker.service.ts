/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/next-step-picker.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-002-BE-03
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind service
 */
import type { NextStep, StageStateName } from '../ports/stage-state.port.js';

/**
 * Class RTM: ST-CUS03-002-BE-03 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class NextStepPicker
 * In plain words: Does one job of the story: it names the next step of a customer. It takes the first open stage, then its first lesson that has an unseen or skipped tip (at the first tip not seen); when every stage is done it names none. A locked stage is never picked and the answer holds ids and a tip number only.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export type PickerTip = 'seen' | 'skipped' | 'not_started';

/** One lesson of a stage as the picker needs it: its id and the state of each tip in tip order. */
export interface PickerLesson {
  readonly lessonId: string;
  readonly tips: readonly PickerTip[];
}

/** One stage in the tenant's order, with its state for the customer. */
export interface PickerStage {
  readonly stageId: string;
  readonly state: StageStateName;
  readonly lessons: readonly PickerLesson[];
}

const bad = (what: string): Error => new Error(`NextStepPicker.pick: ${what}`);

export class NextStepPicker {
  /** The next step: the first open stage with something left, its first lesson with a tip that is not seen, at that tip; null when nothing is left. A locked stage and a done stage are never picked. */
  pick(stages: readonly PickerStage[]): NextStep | null {
    if (!Array.isArray(stages)) throw bad('the stages must be a list');
    for (const stage of stages) {
      if (typeof stage !== 'object' || stage === null || typeof stage.stageId !== 'string' || !Array.isArray(stage.lessons)) throw bad('a stage is not as expected');
      if (stage.state !== 'open') continue;
      for (const lesson of stage.lessons) {
        const tipIndex = lesson.tips.findIndex((t: PickerTip) => t !== 'seen');
        if (tipIndex >= 0) return { stageId: stage.stageId, lessonId: lesson.lessonId, tipIndex };
      }
    }
    return null;
  }
}
