/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/core/src/errors/not-ready.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-001-BE-07
 * @story US-PLT02-001
 * @contract API-HLT-02
 * @slice 1  @action new  @kind exception
 */

/**
 * Class RTM: ST-PLT02-001-BE-07 | US-PLT02-001 | API-HLT-02 | criteria none of its own (platform controls apply)
 * @class NotReadyException
 * @owasp A05 AC-SEC-PLT02-X-04
 * Control (A05): It carries no stack, path, version or setting name and no tenant data [Reuse StandardErrorFilter, BaseException (LLD-EPIC-PLT-01)]
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NotReadyException {

  /**
   * @story US-PLT02-001  @contract API-HLT-02  @subtask ST-PLT02-001-BE-07
   * In plain words: carry the error code and a safe message; no name, number or code value in the message.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Carry the error code and a safe message; no name, number or code value in the message.
  }
}
