/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/errors/connector-not-configured.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-011-BE-05
 * @story US-CUS01-011
 * @contract API-AUTH-02
 * @slice 11  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * ConnectorNotConfiguredException: standard refusal 503 with code CONNECTOR_NOT_CONFIGURED. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: Text messages are not available now. Try again later.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-011 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-011-BE-05
 * @story    US-CUS01-011
 * @subtask  ST-CUS01-011-BE-05
 * @contract none
 * @dependencies none (framework only)
 */
export class ConnectorNotConfiguredException extends BaseException {
  static readonly CODE = 'CONNECTOR_NOT_CONFIGURED';
  static readonly MESSAGE = 'Text messages are not available now. Try again later.';

  constructor(cause?: unknown) {
    super(ConnectorNotConfiguredException.CODE, ConnectorNotConfiguredException.MESSAGE, 503, [], cause);
  }
}
