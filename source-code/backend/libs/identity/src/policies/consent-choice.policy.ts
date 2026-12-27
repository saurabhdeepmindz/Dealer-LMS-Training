/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/consent-choice.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-08
 * @story US-CUS01-002
 * @contract API-AUTH-07
 * @slice 2  @action new  @kind policy
 */
import { BaseException } from '@libs/common';
import type { ConsentChoiceKey } from '../models/consent-record.model.js';

/** The standard 422 of the platform (the same code and text as ValidationFailedException; the identity library may not import the core library). */
const refuse = (field: string, message: string): BaseException => new BaseException('VALIDATION_FAILED', 'Some fields are not valid.', 422, [{ field, message }]);

const WITHDRAWABLE: readonly ConsentChoiceKey[] = ['messages', 'improve-lessons'];

/**
 * ConsentChoicePolicy: assertWithdrawable. The rule of what a customer may switch off.
 * In plain words: the learning record is always on and cannot be withdrawn (standard 422 naming the field); messages and improving
 * the lessons may be withdrawn, and a choice named twice is one choice. Returns the choices to switch off.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-07 | subtask ST-CUS01-002-BE-08
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-08
 * @contract API-AUTH-07
 * @dependencies BaseException (ST-PLT01-011-BE-07)
 */
export class ConsentChoicePolicy {
  assertWithdrawable(choices: readonly string[]): ConsentChoiceKey[] {
    if (!Array.isArray(choices)) throw refuse('choices', 'Name the choices to withdraw.');
    const out: ConsentChoiceKey[] = [];
    for (const c of choices) {
      if (c === 'learning-record') throw refuse('learningRecord', 'The learning record is needed and cannot be withdrawn.');
      if (!WITHDRAWABLE.includes(c as ConsentChoiceKey)) throw refuse(String(c).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40) || '(invalid name)', 'This choice cannot be withdrawn.');
      if (!out.includes(c as ConsentChoiceKey)) out.push(c as ConsentChoiceKey);
    }
    return out;
  }
}
