/**
 * @file    question-refused.exception.ts
 * @module  Assistant
 * @story   US-CUS04-003
 * @subtask ST-CUS04-003-BE-07
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: a typed question that breaks a rule is refused naming the field; nothing typed is repeated.
 */
import { BaseException } from '@libs/common';

export class QuestionRefusedException extends BaseException {
  constructor(field: 'text' | 'language', message: string) {
    super('VALIDATION_FAILED', 'Some fields are not valid.', 422, [{ field, message }]);
  }
}
