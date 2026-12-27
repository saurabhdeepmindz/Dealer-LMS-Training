/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/errors/provider-failed.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-011-BE-06
 * @story US-CUS01-011
 * @contract none
 * @slice 11  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * ProviderFailedException: standard refusal 502 with code MESSAGE_PROVIDER_FAILED. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: The message could not be sent.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-011 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-011-BE-06
 * @story    US-CUS01-011
 * @subtask  ST-CUS01-011-BE-06
 * @contract none
 * @dependencies none (framework only)
 */
export class ProviderFailedException extends BaseException {
  static readonly CODE = 'MESSAGE_PROVIDER_FAILED';
  static readonly MESSAGE = 'The message could not be sent.';

  constructor(cause?: unknown) {
    super(ProviderFailedException.CODE, ProviderFailedException.MESSAGE, 502, [], cause);
  }
}
