/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/config/public-routes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-009-BE-08
 * @story US-STF01-009
 * @contract none
 * @slice 9  @action extend  @kind config
 */

/**
 * Class RTM: ST-STF01-009-BE-08 | US-STF01-009 | none | criteria none of its own (platform controls apply)
 * @class PublicRoutes
 * @owasp A01 AC-SEC-STF01-X-01
 * Control (A01): A route not on the written public list needs a valid token; a refusal writes a security-log entry [Reuse RouteGuard, PublicRouteList (LLD-EPIC-PLT-01)]
 * In plain words: Typed settings read from one place; the numbers are never written inside the code.
 * @dependencies PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02); RouteInventory.assertGuardedOrPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublicRoutes {

  /**
   * @story US-STF01-009  @contract none  @subtask ST-STF01-009-BE-08
   * In plain words: add the public staff routes with the reason: sign-in, second step, forgot, reset, accept. Refresh, sign-out and me are not public. Any route not on the list needs a valid token; the ...
   * @dependencies PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02); RouteInventory.assertGuardedOrPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16)
   */
  list(): void {
    // TODO: Add the public staff routes with the reason: sign-in, second step, forgot, reset, accept.
    //       Refresh, sign-out and me are not public. Any route not on the list needs a valid token; the
    //       route inventory test fails the build otherwise.
  }
}
