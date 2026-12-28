/**
 * @file    clip-refused.exception.ts
 * @module  Assistant
 * @story   US-CUS04-004
 * @subtask ST-CUS04-004-BE-06
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: a voice clip that is the wrong type or too long (422) or too large (413) is refused.
 */
import { BaseException } from '@libs/common';

export class ClipRefusedException extends BaseException {
  constructor(status: 413 | 422, message: string) {
    super('CLIP_REFUSED', 'The voice clip cannot be used.', status, [{ field: 'file', message }]);
  }
}
