/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-registry.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-001-BE-05
 * @story US-INT02-001
 * @contract none
 * @slice 1  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-001-BE-05 | US-INT02-001 | none | criteria none of its own (platform controls apply)
 * @class ConnectorRegistry
 * In plain words: Does one job of the story: platform defines one standard connector per kind and uses the tenant's chosen one (MVP: text message, speech and answer). In short: read the provider list of ConnectorCatalogConfig for the kind; mark available false for WhatsApp and loyalty in the MVP.
 * @dependencies ConnectorCatalogConfig.list (ST-INT02-001-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorRegistry {

  /**
   * @story US-INT02-001  @contract none  @subtask ST-INT02-001-BE-05
   * In plain words: return the four kinds from ConnectorCatalogConfig.list with their state: available or not yet available.
   * @dependencies ConnectorCatalogConfig.list (ST-INT02-001-BE-02)
   */
  kinds(): void {
    // TODO: Return the four kinds from ConnectorCatalogConfig.list with their state: available or not
    //       yet available.
  }

  /**
   * @story US-INT02-001  @contract none  @subtask ST-INT02-001-BE-05
   * In plain words: read the provider list of ConnectorCatalogConfig for the kind; mark available false for WhatsApp and loyalty in the MVP.
   * @dependencies ConnectorCatalogConfig.list (ST-INT02-001-BE-02)
   */
  providersFor(): void {
    // TODO: Read the provider list of ConnectorCatalogConfig for the kind; mark available false for
    //       WhatsApp and loyalty in the MVP.
  }

  /**
   * @story US-INT02-001  @contract none  @subtask ST-INT02-001-BE-05
   * In plain words: return true for a kind that is available in the MVP (text message, speech and answer); false for WhatsApp and loyalty.
   * @dependencies none
   */
  isAvailable(): void {
    // TODO: 1 Return true for a kind that is available in the MVP (text message, speech and answer);
    //       false for WhatsApp and loyalty.
    // TODO: 2 An unknown kind is false, never an error.
  }
}
