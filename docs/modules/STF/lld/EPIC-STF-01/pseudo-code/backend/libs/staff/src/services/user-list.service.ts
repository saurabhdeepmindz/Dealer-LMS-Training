/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/user-list.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-007-BE-04
 * @story US-STF01-007
 * @contract none
 * @slice 7  @action new  @kind service
 */

/**
 * Class RTM: ST-STF01-007-BE-04 | US-STF01-007 | none | criteria AC-SEC-STF01-39-09
 * @class UserListService
 * In plain words: Does one job of the story: tenant administrator reads the user list and the roles (phase 1). In short: read the tenant from TenantContext.requireTenant (never from the request).
 * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); StaffUserRepository.listPage (ST-STF01-001-BE-11); RoleCatalogue.assignableBy (ST-STF01-009-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UserListService {

  /**
   * @story US-STF01-007  @contract none  @subtask ST-STF01-007-BE-04
   * In plain words: read the tenant from TenantContext.requireTenant (never from the request).
   * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); StaffUserRepository.listPage (ST-STF01-001-BE-11)
   */
  list(): void {
    // TODO: 1 Read the tenant from TenantContext.requireTenant (never from the request).
    // TODO: 2 SortFilterWhitelist.assertSort and assertFilter,
    //       RequestLimitsPolicy.assertWithin(pageSize); search text through SearchTerm.toLikePattern.
    // TODO: 3 StaffUserRepository.listPage (cursor, total).
    // TODO: 4 Mark the caller's row and expired invitations (InvitationRepository).
    // TODO: 5 Return through UserListTransformer.
  }

  /**
   * @story US-STF01-007  @contract none  @subtask ST-STF01-007-BE-04
   * In plain words: RoleCatalogue.assignableBy(callerRole) marks the roles the caller may give; the answer holds code, plain description and the flag.
   * @dependencies RoleCatalogue.assignableBy (ST-STF01-009-BE-01)
   */
  roles(): void {
    // TODO: RoleCatalogue.assignableBy(callerRole) marks the roles the caller may give; the answer
    //       holds code, plain description and the flag.
  }
}
