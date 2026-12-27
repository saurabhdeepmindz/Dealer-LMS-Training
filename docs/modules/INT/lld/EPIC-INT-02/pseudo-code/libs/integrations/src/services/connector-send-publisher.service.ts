/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-send-publisher.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-09
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action OutboxWriter, TransactionHelper  @kind service
 */

/**
 * Class RTM: ST-INT02-006-BE-09 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class ConnectorSendPublisher
 * In plain words: Does one job of the story: platform calls the provider through the connector, records a failure and keeps the programme running.
 * @dependencies ConnectorSendMessage (ST-INT02-006-BE-14); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorSendPublisher {

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-09
   * In plain words: build a ConnectorSendMessage with tenant, kind, operation, payload reference and a send key (a hash of tenant, kind, operation and payload id).
   * @dependencies ConnectorSendMessage (ST-INT02-006-BE-14); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02)
   */
  enqueue(): void {
    // TODO: 1 Build a ConnectorSendMessage with tenant, kind, operation, payload reference and a send
    //       key (a hash of tenant, kind, operation and payload id).
    // TODO: 2 Write it to the outbox in the caller's transaction (OutboxWriter.add) so that a
    //       rolled-back action sends nothing.
  }
}
