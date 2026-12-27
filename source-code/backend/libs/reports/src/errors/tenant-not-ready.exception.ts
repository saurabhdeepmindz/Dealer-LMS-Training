/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/errors/tenant-not-ready.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-003-BE-06
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind exception
 */

/**
 * Class RTM: ST-PLT02-003-BE-06 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TenantNotReadyException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data. Others use it: Thrown by assertCanOpen (409 with the missing items).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantNotReadyException {

  /**
   * @story US-PLT02-003  @contract TBD-PLT02-02 (TBD-Future)  @subtask ST-PLT02-003-BE-06
   * In plain words: carry the error code and a safe message; no name, number or code value in the message.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Carry the error code and a safe message; no name, number or code value in the message.
  }
}
