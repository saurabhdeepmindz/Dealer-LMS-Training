/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/media-address.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-003-BE-12
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind fake
 */

/**
 * Class RTM: ST-CUS03-003-BE-12 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class FakeMediaAddress
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FakeMediaAddress {

  /**
   * @story US-CUS03-003  @contract none  @subtask ST-CUS03-003-BE-12
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  signedAddress(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
