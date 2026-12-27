/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/sign-in-scope-resolver.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-05
 * @story US-STF01-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-STF01-001-BE-05 | US-STF01-001 | none | criteria AC-SEC-STF01-41-03
 * @class SignInScopeResolver
 * In plain words: Decides whether a call is for the platform console or a tenant console, and which tenant.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SignInScopeResolver {

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-05
   * In plain words: returns the console and the tenant of a public call
   * @dependencies none
   */
  resolve(): void {
    // TODO: 1 Read the host through TenantResolverPort.resolveFromHost (LLD-EPIC-PLT-02); the platform
    //       host gives the platform console, a tenant host gives that tenant.
    // TODO: 2 An unknown host throws the standard not-found answer; the tenant never comes from the
    //       body, path or query (AC-SEC-STF01-41-03).
  }
}
