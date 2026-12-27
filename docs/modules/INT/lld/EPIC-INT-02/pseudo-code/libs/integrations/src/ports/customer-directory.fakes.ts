/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/customer-directory.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-009-BE-08
 * @story US-INT02-009
 * @contract none
 * @slice 9  @action -  @kind fake
 */

/**
 * Class RTM: ST-INT02-009-BE-08 | US-INT02-009 | none | criteria none of its own (platform controls apply)
 * @class InMemoryCustomerDirectory
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class. Others use it: Stand-in until the registration epic gives the adapter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryCustomerDirectory {

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-08
   * In plain words: keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.
   * @dependencies none
   */
  findByCustomerId(): void {
    // TODO: Keep everything in memory: answer from the values given to seed(); a call for something
    //       never seeded gets the same 'nothing found' answer as the real class, not an error.
    // TODO: Never read or write a file, a table or the network; failNext, where the class has it,
    //       makes the next call fail once.
  }

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-08
   * In plain words: keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.
   * @dependencies none
   */
  findByPhone(): void {
    // TODO: Keep everything in memory: answer from the values given to seed(); a call for something
    //       never seeded gets the same 'nothing found' answer as the real class, not an error.
    // TODO: Never read or write a file, a table or the network; failNext, where the class has it,
    //       makes the next call fail once.
  }

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-08
   * In plain words: keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.
   * @dependencies none
   */
  addContact(): void {
    // TODO: Keep everything in memory: answer from the values given to seed(); a call for something
    //       never seeded gets the same 'nothing found' answer as the real class, not an error.
    // TODO: Never read or write a file, a table or the network; failNext, where the class has it,
    //       makes the next call fail once.
  }

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-08
   * In plain words: keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.
   * @dependencies none
   */
  updateContact(): void {
    // TODO: Keep everything in memory: answer from the values given to seed(); a call for something
    //       never seeded gets the same 'nothing found' answer as the real class, not an error.
    // TODO: Never read or write a file, a table or the network; failNext, where the class has it,
    //       makes the next call fail once.
  }

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-08
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, customer ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).
  }
}
