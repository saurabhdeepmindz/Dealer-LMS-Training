/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/seeds/staff-roles.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-009-BE-07
 * @story US-STF01-009
 * @contract none
 * @slice 9  @action new  @kind seed
 */

/**
 * Class RTM: ST-STF01-009-BE-07 | US-STF01-009 | none | criteria none of its own (platform controls apply)
 * @class StaffRolesSeed
 * In plain words: Inserts the five role rows with permissions and menu items.
 * @dependencies RoleCatalogue.refresh (ST-STF01-009-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffRolesSeed {

  /**
   * @story US-STF01-009  @contract none  @subtask ST-STF01-009-BE-07
   * In plain words: writes the five role rows if they are missing
   * @dependencies RoleCatalogue.refresh (ST-STF01-009-BE-01)
   */
  run(): void {
    // TODO: 1 For each of the five role codes insert the row (code, name, level, permissions, menu
    //       items, plain description) when it is not there; running twice changes nothing.
    // TODO: 2 Call RoleCatalogue.refresh when a row is written.
  }
}
