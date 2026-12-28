/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/tenant-messages.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-006-BE-07
 * @story US-CUS04-006
 * @contract none
 * @slice 6  @action new  @kind fake
 */

/**
 * Class RTM: ST-CUS04-006-BE-07 | US-CUS04-006 | none | criteria none of its own (platform controls apply)
 * @class InMemoryTenantMessages
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTenantMessages {

  /**
   * @story US-CUS04-006  @contract none  @subtask ST-CUS04-006-BE-07
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  read(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS04-006  @contract none  @subtask ST-CUS04-006-BE-07
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
