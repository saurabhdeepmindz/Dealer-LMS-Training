/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/speech-failed.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-004-BE-07
 * @story US-CUS04-004
 * @contract none
 * @slice 4  @action new  @kind exception
 */

import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS04-004-BE-07 | US-CUS04-004 | none | criteria none of its own (platform controls apply)
 * @class SpeechFailedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SpeechFailedException extends BaseException {
  /** `message` is the tenant's own try-again wording; the cause stays in the server. */
  constructor(message: string, cause?: unknown) {
    super('SPEECH_FAILED', message, 503, [], cause);
  }
}
