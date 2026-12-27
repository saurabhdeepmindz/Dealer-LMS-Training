/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/errors/file-checksum.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-14
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS03-003-BE-14 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class FileChecksumException
 * In plain words: A named refusal (409) for a stored picture or clip whose checksum no longer matches the published one. It uses the code and message of the platform's refusal of a changed file; the body never names the file and the reason is kept for the log only.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FileChecksumException extends BaseException {
  static readonly CODE = 'FILE_REFUSED';
  static readonly MESSAGE = 'The stored file has changed and is not given out.';

  constructor(reason?: unknown) {
    super(FileChecksumException.CODE, FileChecksumException.MESSAGE, 409, [], reason);
  }
}
