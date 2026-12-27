/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/tests/tenancy/tenancy-probe.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-15
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action extend  @kind test
 */

/**
 * Class RTM: ST-CUS01-003-BE-15 | US-CUS01-003 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class TenancyProbe
 * In plain words: The platform probe that proves one tenant cannot read or write another tenant's rows; this epic adds its tables.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenancyProbe {

  /**
   * @story US-CUS01-003  @contract API-AUTH-01  @subtask ST-CUS01-003-BE-15
   * In plain words: proves a read across tenants returns nothing
   * @dependencies none
   */
  crossTenantRead(): void {
    // TODO: 1 Add registration, customer, one_time_code, consent_notice and consent_record to the
    //       probe list.
    // TODO: 2 As tenant B read rows made by tenant A: expect no row and no error text that names the
    //       other tenant.
  }

  /**
   * @story US-CUS01-003  @contract API-AUTH-01  @subtask ST-CUS01-003-BE-15
   * In plain words: proves a write across tenants is refused
   * @dependencies none
   */
  crossTenantWrite(): void {
    // TODO: As tenant B try to update or delete a row of tenant A in each table above: expect zero
    //       rows changed.
  }
}
