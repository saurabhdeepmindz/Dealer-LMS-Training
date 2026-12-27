/**
 * @file    file-refused.exception.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/errors/file-refused.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-09
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * FileRefusedException: (422 or 409). Files: checked by content, kept safe, changes detected. In plain words: Thrown by FileChecker and FileStore.
 */

import { BaseException } from '@libs/common';

export type FileRefusalReason = 'type' | 'size' | 'name' | 'damaged' | 'empty' | 'changed' | 'missing';

/** What the log keeps about a refused file (never in the body). */
export interface FileRefusalDetail {
  readonly name?: string;
  readonly size?: number;
  readonly limit?: number;
}

const TEXT: Readonly<Record<FileRefusalReason, string>> = {
  type: 'This kind of file is not allowed.',
  size: 'The file is too large.',
  name: 'The file name is not allowed.',
  damaged: 'The file is damaged.',
  empty: 'The file is empty.',
  changed: 'The stored file has changed and is not given out.',
  missing: 'The file was not found.',
};
const STATUS: Readonly<Record<FileRefusalReason, number>> = { type: 422, size: 422, name: 422, damaged: 422, empty: 422, changed: 409, missing: 404 };

/**
 * FileRefusedException: (422 or 409). Files: checked by content, kept safe, changes detected.
 * In plain words: Thrown by FileChecker and FileStore.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-09
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-09
 * @contract none
 * @ac       AC-US-PLT01-004-01
 * @dependencies none (framework only)
 */
export class FileRefusedException extends BaseException {
  static readonly CODE = 'FILE_REFUSED';
  static readonly MESSAGE = 'The file cannot be used.';
  readonly detail?: FileRefusalDetail;

  /**
   * FileRefusedException.constructor: one fixed text per reason; the detail goes to the log only.
   * In plain words: the standard failure for an upload that is refused (422), a stored file that changed (409) or a file that is not
   * there (404); the body never names the file.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-09
   * @contract none
   * @ac       AC-US-PLT01-004-01
   */
  constructor(readonly reason: FileRefusalReason, detail?: FileRefusalDetail) {
    super(FileRefusedException.CODE, FileRefusedException.MESSAGE, STATUS[reason], [{ field: 'file', message: TEXT[reason] }]);
    if (detail) {
      this.detail = {
        ...detail,
        ...(detail.name === undefined ? {} : { name: detail.name.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, '').slice(0, 100) }),
      };
    }
  }
}
