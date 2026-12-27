/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/in-memory-logo-file.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-002-BE-05
 * @story US-TEN01-002
 * @contract none
 * @slice 2  @action new  @kind fake  @phase 1
 */

/**
 * Class RTM: ST-TEN01-002-BE-05 | US-TEN01-002 | none | criteria none of its own (platform controls apply)
 * @class InMemoryLogoFile
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryLogoFile {

  /**
   * @story US-TEN01-002  @contract none  @subtask ST-TEN01-002-BE-05
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  assertOwnedAccepted(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-TEN01-002  @contract none  @subtask ST-TEN01-002-BE-05
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  shortAddress(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-TEN01-002  @contract none  @subtask ST-TEN01-002-BE-05
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
