/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/constants/tenant-transitions.constants.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-004-BE-06
 * @story US-TNT01-004
 * @contract none
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT01-004-BE-06 | US-TNT01-004 | none | criteria AC-SEC-TNT01-44-02
 * @class TenantTransitions
 * In plain words: The one table of allowed tenant state changes, given to StatusTransitionPolicy as data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantTransitions {

  /**
   * @story US-TNT01-004  @contract none  @subtask ST-TNT01-004-BE-06
   * In plain words: lists the allowed changes
   * @dependencies none
   */
  table(): void {
    // TODO: 1 Active to Suspended (suspend), Suspended to Active (reactivate), Active to Offboarded
    //       and Suspended to Offboarded (offboard, to confirm); every other pair is not allowed.
    // TODO: 2 Offboarded is final: no change leaves it (AC-SEC-TNT01-44-02). The table is data; no
    //       state name is written in a service.
  }
}
