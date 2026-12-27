/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/ports/metrics-sink.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-010-BE-03
 * @story US-PLT02-010
 * @contract none (platform)
 * @slice 10  @action new  @kind port
 */

/**
 * Class RTM: ST-PLT02-010-BE-03 | US-PLT02-010 | none (platform) | criteria none of its own (platform controls apply)
 * @class MetricsSinkPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface MetricsSinkPort {

  /**
   * @story US-PLT02-010  @contract none (platform)  @subtask ST-PLT02-010-BE-03
   * In plain words: contract of publish: input, answer and refusals as in the register of LLD section 3 (owner epic).
   * @dependencies none
   */
  // TODO: Contract of publish: input, answer and refusals as in the register of LLD section 3 (owner
  //       epic).
  publish(): unknown;
}
