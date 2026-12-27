/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/tests/tenancy/tenancy-probe.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-13
 * @story US-CUS02-004
 * @contract API-PRG-02, API-PRG-04
 * @slice 4  @action extend  @kind test
 */

/**
 * Class RTM: ST-CUS02-004-BE-13 | US-CUS02-004 | API-PRG-02, API-PRG-04 | criteria none of its own (platform controls apply)
 * @class TenancyProbe
 * In plain words: A test that walks the story or the epic from end to end.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenancyProbe {

  /**
   * @story US-CUS02-004  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-004-BE-13
   * In plain words: proves a customer of one tenant cannot read progress of another
   * @dependencies none
   */
  crossTenantRead(): void {
    // TODO: 1 Create progress rows in tenant A and sign in as a customer of tenant B.
    // TODO: 2 Call API-PRG-02 with ids of tenant A; assert 404 or an empty answer and no data of A.
  }

  /**
   * @story US-CUS02-004  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-004-BE-13
   * In plain words: proves a customer of one tenant cannot save progress into another
   * @dependencies none
   */
  crossTenantWrite(): void {
    // TODO: 1 Sign in as a customer of tenant B and call API-PRG-04 with a lesson id of tenant A.
    // TODO: 2 Assert the refusal (404/403) and that no row is written in either tenant.
  }
}
