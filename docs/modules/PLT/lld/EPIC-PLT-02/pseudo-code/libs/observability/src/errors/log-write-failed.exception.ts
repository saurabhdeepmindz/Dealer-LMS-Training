/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/errors/log-write-failed.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-010-BE-06
 * @story US-PLT02-010
 * @contract none (platform)
 * @slice 10  @action new  @kind exception
 */

/**
 * Class RTM: ST-PLT02-010-BE-06 | US-PLT02-010 | none (platform) | criteria none of its own (platform controls apply)
 * @class LogWriteFailedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LogWriteFailedException {

  /**
   * @story US-PLT02-010  @contract none (platform)  @subtask ST-PLT02-010-BE-06
   * In plain words: carry the error code and a safe message; no name, number or code value in the message.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Carry the error code and a safe message; no name, number or code value in the message.
  }
}
