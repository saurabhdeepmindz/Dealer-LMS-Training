/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/active-tenant-list.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-006-BE-06
 * @story US-DLR01-006
 * @contract TBD-DLR01-09 (TBD-Future)
 * @slice 6  @action new  @kind port
 */

/**
 * Class RTM: ST-DLR01-006-BE-06 | US-DLR01-006 | TBD-DLR01-09 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ActiveTenantListPort
 * In plain words: A named door to the list of active tenants.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ActiveTenantListPort {

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09 (TBD-Future)  @subtask ST-DLR01-006-BE-06
   * In plain words: answer: the ids of tenants whose state is active; a suspended or offboarded tenant is not in the list (implemented by the platform tenant library).
   * @dependencies none
   */
  // TODO: Answer: the ids of tenants whose state is active; a suspended or offboarded tenant is not in
  //       the list (implemented by the platform tenant library).
  list(): unknown;
}
