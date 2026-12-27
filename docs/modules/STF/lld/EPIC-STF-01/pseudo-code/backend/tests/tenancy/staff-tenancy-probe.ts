/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/tests/tenancy/staff-tenancy-probe.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-009-BE-10
 * @story US-STF01-009
 * @contract none
 * @slice 9  @action new  @kind test
 */

/**
 * Class RTM: ST-STF01-009-BE-10 | US-STF01-009 | none | criteria AC-SEC-STF01-25-03
 * @class StaffTenancyProbe
 * In plain words: Entries of staff data for the tenant-separation test.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffTenancyProbe {

  /**
   * @story US-STF01-009  @contract none  @subtask ST-STF01-009-BE-10
   * In plain words: adds the staff data to the tenant probe
   * @dependencies none
   */
  register(): void {
    // TODO: Add staff_user, staff_invitation and staff_mail_record: a caller of tenant B reads nothing
    //       of tenant A (AC-SEC-STF01-25-03).
  }
}
