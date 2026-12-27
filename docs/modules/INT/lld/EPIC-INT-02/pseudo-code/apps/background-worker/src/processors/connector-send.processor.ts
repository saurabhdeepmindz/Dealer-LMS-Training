/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/processors/connector-send.processor.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-15
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action SecurityEventEmitter  @kind service
 */

/**
 * Class RTM: ST-INT02-006-BE-15 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class ConnectorSendProcessor
 * In plain words: Does one job of the story: platform calls the provider through the connector, records a failure and keeps the programme running. In short: registered with JobConsumer (LLD-EPIC-PLT-02) for the message type connector.send; the consumer opens the envelope, claims the key (MessageDedupe.claim) and retries with the platform waits.
 * @dependencies PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); ConnectorCallService.call (ST-INT02-006-BE-07); ConnectorFailureLog.record (ST-INT02-006-BE-10); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorSendProcessor {

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-15
   * In plain words: registered with JobConsumer (LLD-EPIC-PLT-02) for the message type connector.send; the consumer opens the envelope, claims the key (MessageDedupe.claim) and retries with the platform waits.
   * @dependencies PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); ConnectorCallService.call (ST-INT02-006-BE-07)
   */
  handle(): void {
    // TODO: 1 Registered with JobConsumer (LLD-EPIC-PLT-02) for the message type connector.send; the
    //       consumer opens the envelope, claims the key (MessageDedupe.claim) and retries with the platform
    //       waits.
    // TODO: 2 PlainDataReader.parse the body (schema only).
    // TODO: 3 ConnectorCallService.call with the send key.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-15
   * In plain words: after the last try the consumer calls QueuePort.moveToDeadLetter (LLD-EPIC-PLT-02).
   * @dependencies ConnectorFailureLog.record (ST-INT02-006-BE-10); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
   */
  onDeadLetter(): void {
    // TODO: 1 After the last try the consumer calls QueuePort.moveToDeadLetter (LLD-EPIC-PLT-02).
    // TODO: 2 This method writes the failure record and SecurityEventEmitter.emit raises the alarm.
    // TODO: 3 The record shows the attempts.
  }
}
