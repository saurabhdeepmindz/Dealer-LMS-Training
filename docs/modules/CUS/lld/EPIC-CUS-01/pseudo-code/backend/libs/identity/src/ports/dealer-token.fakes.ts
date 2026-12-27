/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/dealer-token.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-001-BE-07
 * @story US-CUS01-001
 * @contract none (test)
 * @slice 1  @action new  @kind fake
 */

/**
 * Class RTM: ST-CUS01-001-BE-07 | US-CUS01-001 | none (test) | criteria none of its own (platform controls apply)
 * @class InMemoryDealerTokenVerifier
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class. Others use it: Stand-in for tests of every epic until the dealer QR class exists.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryDealerTokenVerifier {

  /**
   * @story US-CUS01-001  @contract none (test)  @subtask ST-CUS01-001-BE-07
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  verify(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS01-001  @contract none (test)  @subtask ST-CUS01-001-BE-07
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
