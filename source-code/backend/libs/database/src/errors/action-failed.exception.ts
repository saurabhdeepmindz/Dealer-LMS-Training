/**
 * @file    action-failed.exception.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/errors/action-failed.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-006-BE-07
 * @story   US-PLT01-006
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ActionFailedException: (standard error). All-or-nothing actions and effects after commit. In plain words: Thrown by run(fn) after rollback.
 */

import { BaseException } from '@libs/common';

/**
 * ActionFailedException: (standard error). All-or-nothing actions and effects after commit.
 * In plain words: Thrown by run(fn) after rollback.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-006 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-006-BE-07
 * @story    US-PLT01-006
 * @subtask  ST-PLT01-006-BE-07
 * @contract none
 * @ac       AC-US-PLT01-006-01
 * @dependencies none (framework only)
 */
export class ActionFailedException extends BaseException {
  static readonly CODE = 'ACTION_FAILED';
  static readonly MESSAGE = 'The action could not be completed. Nothing was changed.';

  constructor(cause?: unknown) {
    super(ActionFailedException.CODE, ActionFailedException.MESSAGE, 500, [], cause);
  }
}
