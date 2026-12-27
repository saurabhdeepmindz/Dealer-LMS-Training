/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/notice-not-found.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-13
 * @story US-CUS01-002
 * @contract API-AUTH-08
 * @slice 2  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * NoticeNotFoundException: standard refusal 404 with code NOTICE_NOT_FOUND. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: The consent notice was not found.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-002-BE-13
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-13
 * @contract none
 * @dependencies none (framework only)
 */
export class NoticeNotFoundException extends BaseException {
  static readonly CODE = 'NOTICE_NOT_FOUND';
  static readonly MESSAGE = 'The consent notice was not found.';

  constructor(cause?: unknown) {
    super(NoticeNotFoundException.CODE, NoticeNotFoundException.MESSAGE, 404, [], cause);
  }
}
