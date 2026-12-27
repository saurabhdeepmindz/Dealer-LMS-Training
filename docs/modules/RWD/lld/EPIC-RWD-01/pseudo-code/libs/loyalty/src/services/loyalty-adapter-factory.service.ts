/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/loyalty/src/services/loyalty-adapter-factory.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-010-BE-03
 * @story US-RWD01-010
 * @contract TBD-RWD01-16 (TBD-Future)
 * @slice 10  @action new  @kind service
 */

/**
 * Class RTM: ST-RWD01-010-BE-03 | US-RWD01-010 | TBD-RWD01-16 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class LoyaltyAdapterFactory
 * In plain words: Does one job of the story: loyalty connector port with a first adapter and a signed callback. In short: choose the adapter by the tenant's connector setting (rule T3); no connector: ConnectorNotConfiguredException, the credit stays pending. The adapter follows the connector framework of ...
 * @dependencies ConnectorSettingsReaderPort.read (ST-RWD01-008-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LoyaltyAdapterFactory {

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-03
   * In plain words: choose the adapter by the tenant's connector setting (rule T3); no connector: ConnectorNotConfiguredException, the credit stays pending. The adapter follows the connector framework of ...
   * @dependencies ConnectorSettingsReaderPort.read (ST-RWD01-008-BE-05)
   */
  forTenant(): void {
    // TODO: Choose the adapter by the tenant's connector setting (rule T3); no connector:
    //       ConnectorNotConfiguredException, the credit stays pending. The adapter follows the connector
    //       framework of the integrations epic (FR-052) once it exists; until then this factory is the
    //       registry.
  }
}
