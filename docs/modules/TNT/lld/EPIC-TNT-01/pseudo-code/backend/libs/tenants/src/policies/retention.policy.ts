/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/policies/retention.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-005-BE-04
 * @story US-TNT01-005
 * @contract none
 * @slice 5  @action new  @kind policy
 */

/**
 * Class RTM: ST-TNT01-005-BE-04 | US-TNT01-005 | none | criteria none of its own (platform controls apply)
 * @class RetentionPolicy
 * In plain words: Works out the date the customer data of an offboarded tenant is deleted.
 * @dependencies TenantsConfig (ST-TNT01-002-BE-13)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RetentionPolicy {

  /**
   * @story US-TNT01-005  @contract none  @subtask ST-TNT01-005-BE-04
   * In plain words: returns the deletion date
   * @dependencies TenantsConfig (ST-TNT01-002-BE-13)
   */
  deletionDate(): void {
    // TODO: Add the retention days of TenantsConfig (90 assumed until the owner decides Q-020,
    //       TBD-TNT01-05) to the offboarding date; return the date only.
  }
}
