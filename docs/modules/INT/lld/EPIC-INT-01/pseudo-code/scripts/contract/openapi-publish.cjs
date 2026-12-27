/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/openapi-publish.cjs
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-004-IN-01
 * @story US-INT01-004
 * @contract none
 * @slice 4  @action -  @kind other
 */

/**
 * Class RTM: ST-INT01-004-IN-01 | US-INT01-004 | none | criteria none of its own (platform controls apply)
 * @class OpenApiPublisher
 * In plain words: Build step that writes the OpenAPI file of each base path from the code and checks it against the running code.
 * @dependencies ContractCheck.run (ST-INT01-001-IN-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OpenApiPublisher {

  /**
   * @story US-INT01-004  @contract none  @subtask ST-INT01-004-IN-01
   * In plain words: build the OpenAPI file of each base path from the code annotations.
   * @dependencies ContractCheck.run (ST-INT01-001-IN-01)
   */
  build(): void {
    // TODO: 1 Build the OpenAPI file of each base path from the code annotations.
    // TODO: 2 compareWithRunning: stop the build if the file and the running code differ.
    // TODO: 3 ReferencePageBuilder.build makes the offline page from the file and packages it with the
    //       contract.
  }

  /**
   * @story US-INT01-004  @contract none  @subtask ST-INT01-004-IN-01
   * In plain words: build the OpenAPI file from the code annotations and read the contract file of the same base path.
   * @dependencies none
   */
  compareWithRunning(): void {
    // TODO: 1 Build the OpenAPI file from the code annotations and read the contract file of the same
    //       base path.
    // TODO: 2 Compare operation by operation: id, method, path, parameters, answers and errors.
    // TODO: 3 Print each difference and stop the build when there is one, so that file and code cannot
    //       drift.
  }
}
