/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/policies/api-version.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-003-BE-02
 * @story US-INT01-003
 * @contract none
 * @slice 3  @action -  @kind policy
 */

/**
 * Class RTM: ST-INT01-003-BE-02 | US-INT01-003 | none | criteria none of its own (platform controls apply)
 * @class ApiVersionPolicy
 * In plain words: Keeps the support rules of a version in one place.
 * @dependencies ApiVersions (ST-INT01-003-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiVersionPolicy {

  /**
   * @story US-INT01-003  @contract none  @subtask ST-INT01-003-BE-02
   * In plain words: read the version from the base path of the call.
   * @dependencies none
   */
  assertSupported(): void {
    // TODO: 1 Read the version from the base path of the call.
    // TODO: 2 Refuse an unknown version with 404; refuse a version whose end date has passed with
    //       VersionRetiredException naming the new version.
  }

  /**
   * @story US-INT01-003  @contract none  @subtask ST-INT01-003-BE-02
   * In plain words: return the end date of the version from ApiVersions, or nothing while the version is current.
   * @dependencies ApiVersions (ST-INT01-003-BE-01)
   */
  endDateOf(): void {
    // TODO: Return the end date of the version from ApiVersions, or nothing while the version is
    //       current.
  }
}
