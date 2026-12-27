/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/certificate-state.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-10
 * @story US-CUS02-004
 * @contract API-PRG-02
 * @slice 4  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS02-004-BE-10 | US-CUS02-004 | API-PRG-02 | criteria none of its own (platform controls apply)
 * @class CertificateStatePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the certificate epic (API-CRT-01).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface CertificateStatePort {

  /**
   * @story US-CUS02-004  @contract API-PRG-02  @subtask ST-CUS02-004-BE-10
   * In plain words: contract of isEarned: input, answer and refusals as in the register of LLD section 3 (Implemented by the certificate epic (API-CRT-01).).
   * @dependencies none
   */
  // TODO: Contract of isEarned: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the certificate epic (API-CRT-01).).
  isEarned(): unknown;
}
