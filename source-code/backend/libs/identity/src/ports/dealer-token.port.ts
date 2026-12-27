/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/dealer-token.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-001-BE-06
 * @story US-CUS01-001
 * @contract API-AUTH-09
 * @slice 1  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS01-001-BE-06 | US-CUS01-001 | API-AUTH-09 | criteria none of its own (platform controls apply)
 * @class DealerTokenPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented once by the dealer QR class of EPIC-TEN-02; returns tenant, dealer, kiosk id when present, or refuses.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface DealerTokenPort {

  /**
   * @story US-CUS01-001  @contract API-AUTH-09  @subtask ST-CUS01-001-BE-06
   * In plain words: contract of verify: input, answer and refusals as in the register of LLD section 3 (Implemented once by the dealer QR class of EPIC-TEN-02; returns tenant, dealer, kiosk id when present, ...
   * @dependencies none
   */
  // TODO: Contract of verify: input, answer and refusals as in the register of LLD section 3
  //       (Implemented once by the dealer QR class of EPIC-TEN-02; returns tenant, dealer, kiosk id when
  //       present, or refuses.).
  verify(): unknown;
}
