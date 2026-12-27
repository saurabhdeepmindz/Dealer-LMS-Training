/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/config/connectors.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-001-BE-02
 * @story US-INT02-001
 * @contract none
 * @slice 1  @action OutsideAddresses, SecurityConfig  @kind config
 */

/**
 * Class RTM: ST-INT02-001-BE-02 | US-INT02-001 | none | criteria none of its own (platform controls apply)
 * @class ConnectorCatalogConfig
 * In plain words: The catalogue of connector kinds and the limits that apply to them.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorCatalogConfig {

  /**
   * @story US-INT02-001  @contract none  @subtask ST-INT02-001-BE-02
   * In plain words: return the kinds: text message, speech and answer (both available in the MVP), WhatsApp and loyalty points (listed, not available until the later phase).
   * @dependencies none
   */
  list(): void {
    // TODO: 1 Return the kinds: text message, speech and answer (both available in the MVP), WhatsApp
    //       and loyalty points (listed, not available until the later phase).
    // TODO: 2 For each kind list its providers: the platform's own ones and the kinds of own provider
    //       a tenant may add.
  }

  /**
   * @story US-INT02-001  @contract none  @subtask ST-INT02-001-BE-02
   * In plain words: return the time limit of one provider call (10 seconds), the number of retries (3), the test limit (5 a minute for each tenant and kind) and the breaker values: open after 5 failures in ...
   * @dependencies none
   */
  limits(): void {
    // TODO: Return the time limit of one provider call (10 seconds), the number of retries (3), the
    //       test limit (5 a minute for each tenant and kind) and the breaker values: open after 5 failures
    //       in 1 minute, stay open 30 seconds (the last two suggested).
  }
}
