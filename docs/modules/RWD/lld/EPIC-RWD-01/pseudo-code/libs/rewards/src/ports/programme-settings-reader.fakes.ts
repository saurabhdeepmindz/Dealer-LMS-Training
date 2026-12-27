/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/programme-settings-reader.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-11
 * @story US-RWD01-003
 * @contract TBD-RWD01-04 (TBD-Future)
 * @slice 3  @action new  @kind fake
 */

/**
 * Class RTM: ST-RWD01-003-BE-11 | US-RWD01-003 | TBD-RWD01-04 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class InMemoryProgrammeSettingsReader
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryProgrammeSettingsReader {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-04 (TBD-Future)  @subtask ST-RWD01-003-BE-11
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, customer ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).
  }

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-04 (TBD-Future)  @subtask ST-RWD01-003-BE-11
   * In plain words: keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.
   * @dependencies none
   */
  dealersMayDefineCoupons(): void {
    // TODO: Keep everything in memory: answer from the values given to seed(); a call for something
    //       never seeded gets the same 'nothing found' answer as the real class, not an error.
    // TODO: Never read or write a file, a table or the network; failNext, where the class has it,
    //       makes the next call fail once.
  }
}
