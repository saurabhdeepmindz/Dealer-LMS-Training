/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/infrastructure/src/ports/secrets-store.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-002-BE-10
 * @story US-TNT02-002
 * @contract none
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-TNT02-002-BE-10 | US-TNT02-002 | none | criteria AC-SEC-TNT02-45-03
 * @class SecretsStorePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back by an epic.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface SecretsStorePort {

  /**
   * @story US-TNT02-002  @contract none  @subtask ST-TNT02-002-BE-10
   * In plain words: contract of put: input, answer and refusals as in the register of LLD section 3 (Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back by an ...
   * @dependencies none
   */
  // TODO: Contract of put: input, answer and refusals as in the register of LLD section 3
  //       (Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back
  //       by an epic.).
  put(): unknown;

  /**
   * @story US-TNT02-002  @contract none  @subtask ST-TNT02-002-BE-10
   * In plain words: contract of has: input, answer and refusals as in the register of LLD section 3 (Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back by an ...
   * @dependencies none
   */
  // TODO: Contract of has: input, answer and refusals as in the register of LLD section 3
  //       (Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back
  //       by an epic.).
  has(): unknown;

  /**
   * @story US-TNT02-002  @contract none  @subtask ST-TNT02-002-BE-10
   * In plain words: contract of remove: input, answer and refusals as in the register of LLD section 3 (Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back by an ...
   * @dependencies none
   */
  // TODO: Contract of remove: input, answer and refusals as in the register of LLD section 3
  //       (Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back
  //       by an epic.).
  remove(): unknown;
}
