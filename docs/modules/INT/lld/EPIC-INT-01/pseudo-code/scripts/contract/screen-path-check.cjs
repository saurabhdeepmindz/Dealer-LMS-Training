/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/screen-path-check.cjs
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-001-IN-02
 * @story US-INT01-001
 * @contract none
 * @slice 1  @action -  @kind other
 */

/**
 * Class RTM: ST-INT01-001-IN-02 | US-INT01-001 | none | criteria none of its own (platform controls apply)
 * @class ScreenPathCheck
 * In plain words: Build step that stops the build when a screen calls a path that is not in the contract.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScreenPathCheck {

  /**
   * @story US-INT01-001  @contract none  @subtask ST-INT01-001-IN-02
   * In plain words: read the paths the screens call: the api service files of the front end, one path string for each call.
   * @dependencies none
   */
  run(): void {
    // TODO: 1 Read the paths the screens call: the api service files of the front end, one path string
    //       for each call.
    // TODO: 2 Read the paths of the three contract files and compare each screen path with them,
    //       treating {id} parts as wildcards.
    // TODO: 3 Print every screen path that is not in the contract with the file and line; stop the
    //       build with exit code 1 when there is one.
  }
}
