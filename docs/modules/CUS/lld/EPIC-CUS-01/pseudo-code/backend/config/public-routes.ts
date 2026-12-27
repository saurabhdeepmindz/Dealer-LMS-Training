/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/config/public-routes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-001-BE-14
 * @story US-CUS01-001
 * @contract API-AUTH-01
 * @slice 1  @action extend  @kind config
 */

/**
 * Class RTM: ST-CUS01-001-BE-14 | US-CUS01-001 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class PublicRoutes
 * In plain words: The written list of routes that need no session. This story adds the five public customer routes.
 * @dependencies PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublicRoutes {

  /**
   * @story US-CUS01-001  @contract API-AUTH-01  @subtask ST-CUS01-001-BE-14
   * In plain words: adds the five public customer routes to the written list
   * @dependencies PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02)
   */
  add(): void {
    // TODO: 1 Add API-AUTH-09 (entry) and API-AUTH-08 (consent notice) as public routes, GET.
    // TODO: 2 Add API-AUTH-01 (register), API-AUTH-02 (request code) and API-AUTH-03 (verify code),
    //       POST, as public routes.
    // TODO: 3 Give each route its tenantFrom value: dealerToken for 09 and 01, registration for 02 and
    //       03 (open point P-7); (suggested) dealerToken for 08.
    // TODO: 4 Every other customer route stays closed without a valid token; PublicRouteList.isPublic
    //       reads this list only.
  }
}
