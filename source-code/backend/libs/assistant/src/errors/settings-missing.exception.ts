/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/settings-missing.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-12
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind exception
 */

import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS04-001-BE-12 | US-CUS04-001 | none | criteria none of its own (platform controls apply)
 * @class SettingsMissingException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SettingsMissingException extends BaseException {
  static readonly CODE = 'SETTINGS_MISSING';
  static readonly MESSAGE = 'The assistant is not set up yet.';

  /** The reason (for the log only) is kept as the cause; the body never holds it. */
  constructor(reason?: unknown) {
    super(SettingsMissingException.CODE, SettingsMissingException.MESSAGE, 500, [], reason);
  }
}
