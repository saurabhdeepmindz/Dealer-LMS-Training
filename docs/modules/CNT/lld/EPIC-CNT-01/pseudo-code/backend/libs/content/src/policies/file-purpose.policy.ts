/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/file-purpose.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-04
 * @story US-CNT01-005
 * @contract none (internal)
 * @slice 5  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT01-005-BE-04 | US-CNT01-005 | none (internal) | criteria AC-SEC-CNT01-28-05
 * @class FilePurposePolicy
 * In plain words: One place that says what each kind of file may be.
 * @dependencies StorageConfig.purposes (ST-CNT01-005-BE-14); FileChecker (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FilePurposePolicy {

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-04
   * In plain words: returns the allowed kinds and size limit of a purpose
   * @dependencies StorageConfig.purposes (ST-CNT01-005-BE-14); FileChecker (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01)
   */
  rulesFor(): void {
    // TODO: 1 Take the purpose and read its allowed kinds and largest size from
    //       StorageConfig.purposes; an unknown purpose throws a standard 422 (AC-SEC-CNT01-28-05).
    // TODO: 2 Return the rules only; the checking of the bytes is done by FileChecker.
  }
}
