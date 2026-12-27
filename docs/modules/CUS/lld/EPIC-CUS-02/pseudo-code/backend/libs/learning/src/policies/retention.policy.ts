/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/policies/retention.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-006-BE-02
 * @story US-CUS02-006
 * @contract none
 * @slice 6  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS02-006-BE-02 | US-CUS02-006 | none | criteria none of its own (platform controls apply)
 * @class RetentionPolicy
 * In plain words: Keeps one rule of the story (platform removes progress after the tenant's retention period) in one small place, so that the services stay short.
 * @dependencies SessionSettingsProvider (ST-CUS02-001-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RetentionPolicy {

  /**
   * @story US-CUS02-006  @contract none  @subtask ST-CUS02-006-BE-02
   * In plain words: gives the date before which progress rows may be removed
   * @dependencies SessionSettingsProvider (ST-CUS02-001-BE-04)
   */
  cutoffFor(): void {
    // TODO: 1 Read the retention months of the tenant (SessionSettingsProvider, suggested default from
    //       the tenant settings).
    // TODO: 2 Return now minus the retention period; rows older than it are removed by the retention
    //       job.
    // TODO: 3 No person data is read here; only the tenant setting.
  }
}
