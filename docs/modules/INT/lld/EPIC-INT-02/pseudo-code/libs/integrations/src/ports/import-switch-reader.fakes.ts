/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/import-switch-reader.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-012-BE-02
 * @story US-INT02-012
 * @contract none
 * @slice 12  @action -  @kind fake
 */

/**
 * Class RTM: ST-INT02-012-BE-02 | US-INT02-012 | none | criteria none of its own (platform controls apply)
 * @class InMemoryImportSwitch
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class. Others use it: Stand-in; off by default.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryImportSwitch {

  /**
   * @story US-INT02-012  @contract none  @subtask ST-INT02-012-BE-02
   * In plain words: keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.
   * @dependencies none
   */
  isOn(): void {
    // TODO: Keep everything in memory: answer from the values given to seed(); a call for something
    //       never seeded gets the same 'nothing found' answer as the real class, not an error.
    // TODO: Never read or write a file, a table or the network; failNext, where the class has it,
    //       makes the next call fail once.
  }

  /**
   * @story US-INT02-012  @contract none  @subtask ST-INT02-012-BE-02
   * In plain words: keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.
   * @dependencies none
   */
  set(): void {
    // TODO: Keep everything in memory: answer from the values given to seed(); a call for something
    //       never seeded gets the same 'nothing found' answer as the real class, not an error.
    // TODO: Never read or write a file, a table or the network; failNext, where the class has it,
    //       makes the next call fail once.
  }
}
