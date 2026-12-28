/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/speech/src/errors/provider-failed.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-016-BE-03
 * @story US-CUS04-016
 * @contract none
 * @slice 16  @action new  @kind exception
 */

import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS04-016-BE-03 | US-CUS04-016 | none | criteria none of its own (platform controls apply)
 * @class ProviderFailedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProviderFailedException extends BaseException {
  constructor(cause?: unknown) {
    super('SPEECH_PROVIDER_FAILED', 'Speech is not available just now. Please type your question.', 503, [], cause);
  }
}
