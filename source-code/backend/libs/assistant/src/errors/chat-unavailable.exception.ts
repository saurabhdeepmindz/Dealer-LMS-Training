/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/chat-unavailable.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-015-BE-04
 * @story US-CUS04-015
 * @contract none
 * @slice 15  @action new  @kind exception
 */

import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS04-015-BE-04 | US-CUS04-015 | none | criteria none of its own (platform controls apply)
 * @class ChatUnavailableException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data. Others use it: Thrown when the chat does not answer in time; the adapter of EPIC-CUS-05 throws it too.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ChatUnavailableException extends BaseException {
  /** `message` is the tenant's own try-again wording; the cause stays in the server. */
  constructor(message: string, cause?: unknown) {
    super('CHAT_UNAVAILABLE', message, 503, [], cause);
  }
}
