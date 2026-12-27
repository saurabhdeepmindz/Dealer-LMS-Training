/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/rbac/rewards-rbac.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-012-BE-02
 * @story US-RWD01-012
 * @contract none
 * @slice 12  @action new  @kind test
 */

/**
 * Class RTM: ST-RWD01-012-BE-02 | US-RWD01-012 | none | criteria none of its own (platform controls apply)
 * @class RewardsRbacSpec
 * In plain words: A test that walks the story or the epic from end to end.
 * @dependencies RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17); TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18); TenancyProbe.crossTenantWrite (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RewardsRbacSpec {

  /**
   * @story US-RWD01-012  @contract none  @subtask ST-RWD01-012-BE-02
   * In plain words: build the matrix of routes by roles from RewardsRestrictedActions (Tenant Administrator, Dealer Administrator, Dealer Staff, Customer, platform operator, no role); ...
   * @dependencies RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17)
   */
  runMatrix(): void {
    // TODO: Build the matrix of routes by roles from RewardsRestrictedActions (Tenant Administrator,
    //       Dealer Administrator, Dealer Staff, Customer, platform operator, no role);
    //       RbacMatrix.forEachRestrictedAction calls each cell as every other role and expects the standard
    //       refusal.
  }

  /**
   * @story US-RWD01-012  @contract none  @subtask ST-RWD01-012-BE-02
   * In plain words: TenancyProbe.crossTenantRead and crossTenantWrite for tier, definition, coupon, redemption and credit; the cross-dealer and cross-customer id cases; a suspended tenant (needs ...
   * @dependencies TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18); TenancyProbe.crossTenantWrite (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
   */
  crossTenant(): void {
    // TODO: TenancyProbe.crossTenantRead and crossTenantWrite for tier, definition, coupon, redemption
    //       and credit; the cross-dealer and cross-customer id cases; a suspended tenant (needs
    //       TenantOpenGuard).
  }

  /**
   * @story US-RWD01-012  @contract none  @subtask ST-RWD01-012-BE-02
   * In plain words: call each dealer-scoped route with the id of a definition or coupon of another dealer.
   * @dependencies none
   */
  crossDealer(): void {
    // TODO: 1 Call each dealer-scoped route with the id of a definition or coupon of another dealer.
    // TODO: 2 Expect 404 or a refusal and no data of the other dealer.
  }

  /**
   * @story US-RWD01-012  @contract none  @subtask ST-RWD01-012-BE-02
   * In plain words: sign in as customer A and call each customer route with the id of a coupon of customer B.
   * @dependencies none
   */
  crossCustomer(): void {
    // TODO: 1 Sign in as customer A and call each customer route with the id of a coupon of customer
    //       B.
    // TODO: 2 Expect not found and no data of B.
  }

  /**
   * @story US-RWD01-012  @contract none  @subtask ST-RWD01-012-BE-02
   * In plain words: suspend the tenant and call each route of stories 1 to 11.
   * @dependencies none
   */
  suspendedTenant(): void {
    // TODO: 1 Suspend the tenant and call each route of stories 1 to 11.
    // TODO: 2 Expect the standard refusal on every route.
  }
}
