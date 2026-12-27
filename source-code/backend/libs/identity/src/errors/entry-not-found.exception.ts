/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/entry-not-found.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-12
 * @story US-CUS01-001
 * @contract API-AUTH-09
 * @slice 1  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * EntryNotFoundException: standard refusal 404 with code ENTRY_NOT_FOUND. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: This link is not valid. Ask the dealer for a new one.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-001-BE-12
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-12
 * @contract none
 * @dependencies none (framework only)
 */
export class EntryNotFoundException extends BaseException {
  static readonly CODE = 'ENTRY_NOT_FOUND';
  static readonly MESSAGE = 'This link is not valid. Ask the dealer for a new one.';

  constructor(cause?: unknown) {
    super(EntryNotFoundException.CODE, EntryNotFoundException.MESSAGE, 404, [], cause);
  }
}
