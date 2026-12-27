/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/go-live-dealer-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-002-BE-06
 * @story US-PLT02-002
 * @contract TBD-PLT02-01 (TBD-Future)
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-PLT02-002-BE-06 | US-PLT02-002 | TBD-PLT02-01 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class GoLiveDealerReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the dealers library (dealer list, API-NET-01).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface GoLiveDealerReaderPort {

  /**
   * @story US-PLT02-002  @contract TBD-PLT02-01 (TBD-Future)  @subtask ST-PLT02-002-BE-06
   * In plain words: contract of countBySizeAndStatus: input, answer and refusals as in the register of LLD section 3 (Implemented by the dealers library (dealer list, API-NET-01).).
   * @dependencies none
   */
  // TODO: Contract of countBySizeAndStatus: input, answer and refusals as in the register of LLD
  //       section 3 (Implemented by the dealers library (dealer list, API-NET-01).).
  countBySizeAndStatus(): unknown;
}
