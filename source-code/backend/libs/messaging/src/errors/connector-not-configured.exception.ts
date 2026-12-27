/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/errors/connector-not-configured.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-011-BE-05
 * @story US-CUS01-011
 * @contract API-AUTH-02
 * @slice 11  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS01-011-BE-05 | US-CUS01-011 | API-AUTH-02 | criteria none of its own (platform controls apply)
 * @class ConnectorNotConfiguredException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorNotConfiguredException {
  // TODO: LLD says: (503)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
