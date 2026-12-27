/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/import-switch.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-012-BE-03
 * @story US-INT02-012
 * @contract none
 * @slice 12  @action TenantContext  @kind service
 */

/**
 * Class RTM: ST-INT02-012-BE-03 | US-INT02-012 | none | criteria none of its own (platform controls apply)
 * @class ImportSwitch
 * In plain words: Does one job of the story: file import is off in the MVP and no live link to the dealer system exists. In short: read the tenant's switch through ImportSwitchReaderPort (the tenant from TenantContext).
 * @dependencies ImportSwitchReaderPort.isOn (ST-INT02-012-BE-01); ImportOffException (ST-INT02-008-BE-14)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportSwitch {

  /**
   * @story US-INT02-012  @contract none  @subtask ST-INT02-012-BE-03
   * In plain words: read the tenant's switch through ImportSwitchReaderPort (the tenant from TenantContext).
   * @dependencies ImportSwitchReaderPort.isOn (ST-INT02-012-BE-01); ImportOffException (ST-INT02-008-BE-14)
   */
  assertOn(): void {
    // TODO: 1 Read the tenant's switch through ImportSwitchReaderPort (the tenant from TenantContext).
    // TODO: 2 When off, or when the read fails (FailClosedRunner in the guard), throw
    //       ImportOffException (409).
    // TODO: 3 No operation for a live link to the dealer system exists; none is designed.
  }
}
