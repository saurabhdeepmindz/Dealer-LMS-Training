/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/breaking-change-check.cjs
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-003-IN-01
 * @story US-INT01-003
 * @contract none
 * @slice 3  @action -  @kind other
 */

/**
 * Class RTM: ST-INT01-003-IN-01 | US-INT01-003 | none | criteria none of its own (platform controls apply)
 * @class BreakingChangeCheck
 * @owasp A08 AC-SEC-INT01-X-20
 * Control (A08): A change that removes or renames a field of a published version stops the build [New (epic-specific build gate; no platform class does this)]
 * In plain words: Build step that stops a change that would break users inside the same version.
 * @dependencies ApiVersions.list (ST-INT01-003-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class BreakingChangeCheck {

  /**
   * @story US-INT01-003  @contract none  @subtask ST-INT01-003-IN-01
   * In plain words: load the last published contract file and the new one.
   * @dependencies ApiVersions.list (ST-INT01-003-BE-01)
   */
  run(): void {
    // TODO: 1 Load the last published contract file and the new one.
    // TODO: 2 diffFields lists removed, renamed or newly required fields and changed rules.
    // TODO: 3 If any is found inside the same version, stop the build.
    // TODO: 4 checkEndDate: for a new version the end date of the old one is stated and at least 6
    //       months ahead.
  }

  /**
   * @story US-INT01-003  @contract none  @subtask ST-INT01-003-IN-01
   * In plain words: load the last published contract file and the new one for the same version.
   * @dependencies none
   */
  diffFields(): void {
    // TODO: 1 Load the last published contract file and the new one for the same version.
    // TODO: 2 List every removed or renamed field, every new required field, every changed type or
    //       meaning, and every changed required rule.
    // TODO: 3 Return the list; an empty list means the change is safe inside the version.
  }

  /**
   * @story US-INT01-003  @contract none  @subtask ST-INT01-003-IN-01
   * In plain words: for a new version find the old version's end date in the contract file; it must be stated.
   * @dependencies none
   */
  checkEndDate(): void {
    // TODO: 1 For a new version find the old version's end date in the contract file; it must be
    //       stated.
    // TODO: 2 Check that the end date is at least 6 months (suggested notice) after the publish day
    //       and the support time is at least 12 months (suggested) from the new version's start.
    // TODO: 3 Otherwise stop the publish naming the version and the date.
  }
}
