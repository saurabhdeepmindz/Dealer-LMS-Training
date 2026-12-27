/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/reference-page-build.cjs
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-004-IN-02
 * @story US-INT01-004
 * @contract none
 * @slice 4  @action -  @kind other
 */

/**
 * Class RTM: ST-INT01-004-IN-02 | US-INT01-004 | none | criteria none of its own (platform controls apply)
 * @class ReferencePageBuilder
 * In plain words: Build step that makes the offline reference page from the contract file.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReferencePageBuilder {

  /**
   * @story US-INT01-004  @contract none  @subtask ST-INT01-004-IN-02
   * In plain words: read the contract file of each base path.
   * @dependencies none
   */
  build(): void {
    // TODO: 1 Read the contract file of each base path.
    // TODO: 2 Write one static page with every operation, its parameters, answers, errors and
    //       examples; the try-a-call part is only in the test-environment build and uses a test key.
    // TODO: 3 Write the page into the delivery folder of the contract, never into the production
    //       image.
  }
}
