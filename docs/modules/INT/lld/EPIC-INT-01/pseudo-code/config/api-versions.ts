/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/config/api-versions.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-003-BE-01
 * @story US-INT01-003
 * @contract none
 * @slice 3  @action SecurityConfig  @kind config
 */

/**
 * Class RTM: ST-INT01-003-BE-01 | US-INT01-003 | none | criteria none of its own (platform controls apply)
 * @class ApiVersions
 * In plain words: The list of base-path versions and their end dates.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiVersions {

  /**
   * @story US-INT01-003  @contract none  @subtask ST-INT01-003-BE-01
   * In plain words: return one row for each version: base path, version name, start date and end date (empty while supported).
   * @dependencies none
   */
  list(): void {
    // TODO: 1 Return one row for each version: base path, version name, start date and end date (empty
    //       while supported).
    // TODO: 2 The end date is the one written in the contract file; the list does not invent a date.
  }
}
