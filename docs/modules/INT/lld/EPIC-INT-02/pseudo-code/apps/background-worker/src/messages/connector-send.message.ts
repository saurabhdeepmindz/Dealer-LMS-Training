/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/messages/connector-send.message.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-14
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action PlainDataReader  @kind service
 */

/**
 * Class RTM: ST-INT02-006-BE-14 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class ConnectorSendMessage
 * In plain words: The message of one send to a provider.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorSendMessage {
  // TODO: Named in the LLD: schema: tenant, kind, operation, payload ref, send key
  // TODO: Declare tenantId, kind, operation, payloadRef and sendKey (the same on every retry); the
  //       schema is checked when the worker reads it.
  // TODO: A message that does not fit goes to the dead letter queue.
}
