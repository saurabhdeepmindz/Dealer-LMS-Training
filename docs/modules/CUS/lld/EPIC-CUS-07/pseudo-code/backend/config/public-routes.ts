/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/config/public-routes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-005-BE-02
 * @story US-CUS07-005
 * @contract none
 * @slice 5  @action extend  @kind config
 */

/**
 * Class RTM: ST-CUS07-005-BE-02 | US-CUS07-005 | none | criteria AC-SEC-CUS-24-01
 * @class PublicRoutes
 * @owasp A01 AC-SEC-CUS-24-01
 * Control (A01): A caller with no session - when the public check (API-PUB-01) is called : it answers; and given the same caller with no session, when any other certificate route is called, then it is refused. Only the check is on the written ... [Reuse PublicRouteList (LLD-EPIC-PLT-01)]
 * In plain words: The written list of routes that need no session; this story adds the public check.
 * @dependencies PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublicRoutes {

  /**
   * @story US-CUS07-005  @contract none  @subtask ST-CUS07-005-BE-02
   * In plain words: adds the public check route to the written list
   * @dependencies PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02)
   */
  list(): void {
    // TODO: 1 Add API-PUB-01 (check a certificate by serial), GET, as a public route; the tenant comes
    //       from the page address (TenantResolverPort).
    // TODO: 2 Every other certificate route stays closed without a valid session;
    //       PublicRouteList.isPublic reads this list only.
  }
}
