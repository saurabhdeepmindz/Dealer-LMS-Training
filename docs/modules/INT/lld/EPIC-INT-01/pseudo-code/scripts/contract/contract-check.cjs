/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/contract-check.cjs
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-001-IN-01
 * @story US-INT01-001
 * @contract none
 * @slice 1  @action -  @kind other
 */

/**
 * Class RTM: ST-INT01-001-IN-01 | US-INT01-001 | none | criteria none of its own (platform controls apply)
 * @class ContractCheck
 * In plain words: Build step that reads the three contract files and stops the build when a part of an operation is missing.
 * @dependencies ScreenPathCheck.run (ST-INT01-001-IN-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContractCheck {

  /**
   * @story US-INT01-001  @contract none  @subtask ST-INT01-001-IN-01
   * In plain words: read the three contract files.
   * @dependencies ScreenPathCheck.run (ST-INT01-001-IN-02)
   */
  run(): void {
    // TODO: 1 Read the three contract files.
    // TODO: 2 For each operation check id, method, path, roles, errors and example; collect the
    //       misses.
    // TODO: 3 Stop the build if anything is missing or unknown.
    // TODO: 4 ScreenPathCheck.run compares the paths used by the screens (front-end service layer)
    //       with the contract paths and stops the build on a path that is not in the contract.
  }

  /**
   * @story US-INT01-001  @contract none  @subtask ST-INT01-001-IN-01
   * In plain words: for each operation of customer.v1, admin.v1 and public.v1 test these parts: id, method, path, roles, errors, example.
   * @dependencies none
   */
  collectMisses(): void {
    // TODO: 1 For each operation of customer.v1, admin.v1 and public.v1 test these parts: id, method,
    //       path, roles, errors, example.
    // TODO: 2 Add one line to the list of misses for each missing part, naming the file, the operation
    //       id and the part.
    // TODO: 3 Return the list; run() stops the build with exit code 1 when the list is not empty.
  }
}
