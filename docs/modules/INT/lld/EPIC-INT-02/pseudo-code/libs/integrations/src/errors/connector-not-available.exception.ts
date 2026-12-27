/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/errors/connector-not-available.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-001-BE-09
 * @story US-INT02-001
 * @contract none
 * @slice 1  @action BaseException  @kind exception
 */

/**
 * Class RTM: ST-INT02-001-BE-09 | US-INT02-001 | none | criteria none of its own (platform controls apply)
 * @class ConnectorNotAvailableException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorNotAvailableException {
  // TODO: Named in the LLD: 422 CONNECTOR_NOT_AVAILABLE, later-phase kind
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
