/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/services/tenant-offboarding.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-005-BE-03
 * @story US-TNT01-005
 * @contract API-PLT-06
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT01-005-BE-03 | US-TNT01-005 | API-PLT-06 | criteria AC-SEC-TNT01-44-04, AC-SEC-TNT01-44-07, AC-SEC-TNT01-44-09, AC-SEC-TNT01-44-02
 * @class TenantOffboardingService
 * @owasp A04 AC-SEC-TNT01-44-04
 * @owasp A07 AC-SEC-TNT01-44-07
 * @owasp A09 AC-SEC-TNT01-44-09
 * Control (A04): A failing step of Offboard undoes every earlier write of the action [Reuse TransactionHelper (LLD-EPIC-PLT-01)]
 * Control (A07): Offboarding ends every session of the tenant through the shared function [Reuse SessionEnd (LLD-EPIC-PLT-01)]
 * Control (A09): Every suspend, reactivate and offboard is audited with who, what, when, reason and result [Reuse AuditWriter (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform administrator offboards a tenant (phase 1). In short: role by the route; ReasonTextPolicy.clean on the reason; ShortCodePolicy.matches(typedCode, shortCode) ignoring case.
 * @dependencies ReasonTextPolicy.clean (ST-TNT01-004-BE-08); ShortCodePolicy.matches (ST-TNT01-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); TenantStateService.change (ST-TNT01-004-BE-04); OffboardingRecordRepository.save (ST-TNT01-005-BE-05); RetentionPolicy.deletionDate (ST-TNT01-005-BE-04); TenantKeyRevokerPort.revokeAll (ST-TNT01-005-BE-07); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantOffboardingService {

  /**
   * @story US-TNT01-005  @contract API-PLT-06  @subtask ST-TNT01-005-BE-03
   * In plain words: role by the route; ReasonTextPolicy.clean on the reason; ShortCodePolicy.matches(typedCode, shortCode) ignoring case.
   * @dependencies ReasonTextPolicy.clean (ST-TNT01-004-BE-08); ShortCodePolicy.matches (ST-TNT01-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); TenantStateService.change (ST-TNT01-004-BE-04); OffboardingRecordRepository.save (ST-TNT01-005-BE-05); RetentionPolicy.deletionDate (ST-TNT01-005-BE-04); TenantKeyRevokerPort.revokeAll (ST-TNT01-005-BE-07); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06)
   */
  offboard(): void {
    // TODO: 1 Role by the route; ReasonTextPolicy.clean on the reason;
    //       ShortCodePolicy.matches(typedCode, shortCode) ignoring case.
    // TODO: 2 In one transaction (TransactionHelper.run): TenantStateService.change(Offboarded) (not
    //       allowed from this state: refused, state unchanged), OffboardingRecordRepository.save with
    //       RetentionPolicy.deletionDate, history row, TenantKeyRevokerPort.revokeAll, AuditWriter.record:
    //       if any step fails every earlier write is undone and the caller gets the standard error.
    // TODO: 3 After the commit SessionEnd.end(tenant, 'tenant offboarded').
    // TODO: 4 Answer with the deletion date. A double click or retry (same Idempotency-Key) has no
    //       second effect.
  }
}
