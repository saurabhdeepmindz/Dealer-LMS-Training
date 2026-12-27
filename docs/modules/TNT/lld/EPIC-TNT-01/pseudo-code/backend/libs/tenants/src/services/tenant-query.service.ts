/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-query.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-001-BE-04
 * @story US-TNT01-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT01-001-BE-04 | US-TNT01-001 | none | criteria AC-SEC-TNT01-42-03, AC-SEC-TNT01-42-04
 * @class TenantQueryService
 * @owasp A03 AC-SEC-TNT01-42-03
 * @owasp A03 AC-SEC-TNT01-42-04
 * Control (A03): A sort or filter name not on the list is refused; a page above the limit is limited [Reuse SortFilterWhitelist, RequestLimitsPolicy (LLD-EPIC-PLT-01)]
 * Control (A03): Hostile text in the search box is treated as plain text [Reuse SearchTerm (LLD-EPIC-PLT-01)]
 * In plain words: Reads the tenant list and the summary tiles.
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); TenantRepository.page (ST-TNT01-001-BE-07); TenantFootprintPort.countsFor (ST-TNT01-001-BE-05); TenantRepository.countByState (ST-TNT01-001-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantQueryService {

  /**
   * @story US-TNT01-001  @contract none  @subtask ST-TNT01-001-BE-04
   * In plain words: SortFilterWhitelist.assertSort and assertFilter; RequestLimitsPolicy.assertWithin(pageSize): an unknown name is refused, a page beyond the limit is limited.
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); TenantRepository.page (ST-TNT01-001-BE-07); TenantFootprintPort.countsFor (ST-TNT01-001-BE-05)
   */
  list(): void {
    // TODO: 1 SortFilterWhitelist.assertSort and assertFilter;
    //       RequestLimitsPolicy.assertWithin(pageSize): an unknown name is refused, a page beyond the limit
    //       is limited.
    // TODO: 2 The search text goes through SearchTerm.toLikePattern so hostile text is plain text.
    // TODO: 3 TenantRepository.page with the state filter and sort.
    // TODO: 4 TenantFootprintPort.countsFor the page; TenantRepository.countByState for the tiles.
    // TODO: 5 Return the page with the cursor.
  }

  /**
   * @story US-TNT01-001  @contract none  @subtask ST-TNT01-001-BE-04
   * In plain words: returns the counts for the summary tiles
   * @dependencies TenantRepository.countByState (ST-TNT01-001-BE-07); TenantFootprintPort.countsFor (ST-TNT01-001-BE-05)
   */
  tiles(): void {
    // TODO: TenantRepository.countByState for Active, Suspended, Offboarded and
    //       TenantFootprintPort.countsFor the customers across tenants; numbers only (TBD-TNT01-02: the
    //       tiles come from the list answer).
  }
}
