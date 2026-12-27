/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/warning-raiser.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-005-BE-02
 * @story US-TNT02-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT02-005-BE-02 | US-TNT02-005 | none | criteria none of its own (platform controls apply)
 * @class WarningRaiser
 * In plain words: Does one job of the story: platform warns at 80 percent and stops a capability at its limit (phase 1). In short: for each tenant and capability at 80 percent or more with no warning this month: UsageWarningRepository.insert (one row per tenant, capability and month). Called by the roll-up.
 * @dependencies UsageWarningRepository.existsFor (ST-TNT02-005-BE-03); UsageWarningRepository.insert (ST-TNT02-005-BE-03); UsageStateCalculator.stateOf (ST-TNT02-006-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WarningRaiser {

  /**
   * @story US-TNT02-005  @contract none  @subtask ST-TNT02-005-BE-02
   * In plain words: for each tenant and capability at 80 percent or more with no warning this month: UsageWarningRepository.insert (one row per tenant, capability and month). Called by the roll-up.
   * @dependencies UsageWarningRepository.existsFor (ST-TNT02-005-BE-03); UsageWarningRepository.insert (ST-TNT02-005-BE-03); UsageStateCalculator.stateOf (ST-TNT02-006-BE-05)
   */
  raiseDue(): void {
    // TODO: For each tenant and capability at 80 percent or more with no warning this month:
    //       UsageWarningRepository.insert (one row per tenant, capability and month). Called by the roll-up.
  }
}
