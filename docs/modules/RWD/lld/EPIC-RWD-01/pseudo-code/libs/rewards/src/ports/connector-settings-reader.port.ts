/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/connector-settings-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-008-BE-05
 * @story US-RWD01-008
 * @contract TBD-RWD01-13 (TBD-Future)
 * @slice 8  @action new  @kind port
 */

/**
 * Class RTM: ST-RWD01-008-BE-05 | US-RWD01-008 | TBD-RWD01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ConnectorSettingsReaderPort
 * In plain words: A named door to the connector settings of the tenant, implemented on TenantConnectorSettingsReader.read of EPIC-INT-02.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ConnectorSettingsReaderPort {

  /**
   * @story US-RWD01-008  @contract TBD-RWD01-13 (TBD-Future)  @subtask ST-RWD01-008-BE-05
   * In plain words: input: tenantId and the connector kind loyalty. Answer: address, key name and adapter name of the tenant, or nothing when none is saved.
   * @dependencies none
   */
  // TODO: 1 Input: tenantId and the connector kind loyalty. Answer: address, key name and adapter name
  //       of the tenant, or nothing when none is saved.
  // TODO: 2 The answer never holds the key itself, only its name in the secrets store.
  read(): unknown;
}
