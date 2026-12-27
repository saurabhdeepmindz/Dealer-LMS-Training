/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/invalid-dealer-token.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-13
 * @story US-CUS01-001
 * @contract API-AUTH-01
 * @slice 1  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * InvalidDealerTokenException: standard refusal 403 with code INVALID_DEALER_TOKEN. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: This link or form cannot be used. Start again from the QR code.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-001-BE-13
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-13
 * @contract none
 * @dependencies none (framework only)
 */
export class InvalidDealerTokenException extends BaseException {
  static readonly CODE = 'INVALID_DEALER_TOKEN';
  static readonly MESSAGE = 'This link or form cannot be used. Start again from the QR code.';

  constructor(cause?: unknown) {
    super(InvalidDealerTokenException.CODE, InvalidDealerTokenException.MESSAGE, 403, [], cause);
  }
}
