/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/tip-step.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-004-BE-03
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind policy
 */
import { BaseException } from '@libs/common';
import type { FieldIssue } from '@libs/common';

/**
 * Class RTM: ST-CUS03-004-BE-03 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class TipStepPolicy
 * @owasp A03 AC-SEC-CUS-06-03
 * Control (A03): A wrong state or a tip number outside the lesson is refused naming the field [Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story in one small place: a progress step must have a state of seen, skipped or done and a tip number that is a whole number inside the lesson; anything else is refused with the standard 422 that names the field and never repeats the value (the same code, status and message as the platform ValidationFailedException; a learning class may not import the core layer).
 * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
/** What the policy checks: the state and tip number as sent. */
export interface TipStepInput {
  readonly state: unknown;
  readonly tipIndex: unknown;
}

/** What the policy needs of the lesson: how many tips it has. */
export interface TipStepLesson {
  readonly tipCount: number;
}

const STATES: readonly string[] = ['seen', 'skipped', 'done'];

export class TipStepPolicy {
  /** Refuses a state outside seen, skipped and done and a tip number that is not a whole number inside the lesson; the standard 422 names each wrong field and never repeats the value. */
  assertStep(step: TipStepInput, lesson: TipStepLesson): void {
    const issues: FieldIssue[] = [];
    const tips = Number.isInteger(lesson?.tipCount) && lesson.tipCount >= 1 ? lesson.tipCount : 0;
    if (typeof step !== 'object' || step === null) issues.push({ field: 'state', message: 'The step is needed.' });
    else {
      if (typeof step.state !== 'string' || !STATES.includes(step.state)) issues.push({ field: 'state', message: 'The state must be seen, skipped or done.' });
      const tip = step.tipIndex;
      if (typeof tip !== 'number' || !Number.isInteger(tip) || tip < 0 || tip >= tips) issues.push({ field: 'tipIndex', message: 'The tip number must be a whole number inside the lesson.' });
    }
    if (issues.length > 0) throw new BaseException('VALIDATION_FAILED', 'Some fields are not valid.', 422, issues);
  }
}
