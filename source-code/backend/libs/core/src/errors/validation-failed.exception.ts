/**
 * @file    validation-failed.exception.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/validation-failed.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-002-BE-07
 * @story   US-PLT01-002
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ValidationFailedException: (422, fields). Input: only well-formed data, hostile text stays text. In plain words: Thrown by the pipe; an epic throws it for a rule broken between fields.
 */

import { BaseException } from '@libs/common';
import type { FieldIssue } from '@libs/common';

/**
 * ValidationFailedException: (422, fields). Input: only well-formed data, hostile text stays text.
 * In plain words: Thrown by the pipe; an epic throws it for a rule broken between fields.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-002-BE-07
 * @story    US-PLT01-002
 * @subtask  ST-PLT01-002-BE-07
 * @contract none
 * @ac       AC-US-PLT01-002-01
 * @dependencies none (framework only)
 */
export class ValidationFailedException extends BaseException {
  static readonly CODE = 'VALIDATION_FAILED';
  static readonly MESSAGE = 'Some fields are not valid.';
  static readonly UNKNOWN_NAME = '(invalid name)';
  static readonly MAX_FIELDS = 50;
  static readonly MAX_MESSAGE = 120;
  private static readonly NAME_PATTERN = /^[A-Za-z0-9_.[\]-]{1,100}$/;

  /**
   * ValidationFailedException.constructor: keeps the broken fields as names and fixed texts.
   * In plain words: the 422 answer names each broken field; a name with odd characters is replaced and nothing the caller sent is repeated.
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-07
   * @contract none
   * @ac       AC-US-PLT01-002-01
   */
  constructor(fields: readonly FieldIssue[]) {
    super(
      ValidationFailedException.CODE,
      ValidationFailedException.MESSAGE,
      422,
      fields.slice(0, ValidationFailedException.MAX_FIELDS).map((f) => ValidationFailedException.clean(f)),
    );
  }

  private static clean(f: FieldIssue): FieldIssue {
    const field = ValidationFailedException.NAME_PATTERN.test(f.field) ? f.field : ValidationFailedException.UNKNOWN_NAME;
    const message = f.message.replace(/[^\x20-\x7e]/g, ' ').slice(0, ValidationFailedException.MAX_MESSAGE);
    return { field, message };
  }
}
