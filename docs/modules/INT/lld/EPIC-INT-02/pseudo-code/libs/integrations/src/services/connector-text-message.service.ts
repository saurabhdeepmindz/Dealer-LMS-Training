/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-text-message.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-08
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-006-BE-08 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class ConnectorTextMessage
 * In plain words: Does one job of the story: platform calls the provider through the connector, records a failure and keeps the programme running. In short: isConfigured: ConnectorFactory.forTenant(text message) without a setting answers false, so the caller reports 'not set up'.
 * @dependencies ConnectorFactory.forTenant (ST-INT02-001-BE-06); ConnectorCallService.call (ST-INT02-006-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorTextMessage {

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-08
   * In plain words: ask ConnectorFactory.forTenant for the text message adapter; false when the tenant has none (not set up).
   * @dependencies ConnectorFactory.forTenant (ST-INT02-001-BE-06)
   */
  isConfigured(): void {
    // TODO: 1 Ask ConnectorFactory.forTenant for the text message adapter; false when the tenant has
    //       none (not set up).
    // TODO: 2 Return adapter.isConfigured() otherwise.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-08
   * In plain words: isConfigured: ConnectorFactory.forTenant(text message) without a setting answers false, so the caller reports 'not set up'.
   * @dependencies ConnectorFactory.forTenant (ST-INT02-001-BE-06); ConnectorCallService.call (ST-INT02-006-BE-07)
   */
  send(): void {
    // TODO: 1 isConfigured: ConnectorFactory.forTenant(text message) without a setting answers false,
    //       so the caller reports 'not set up'.
    // TODO: 2 send passes the message and the send key to ConnectorCallService.call; the key is the
    //       provider's idempotency key, so a success is never repeated by a retry.
  }
}
