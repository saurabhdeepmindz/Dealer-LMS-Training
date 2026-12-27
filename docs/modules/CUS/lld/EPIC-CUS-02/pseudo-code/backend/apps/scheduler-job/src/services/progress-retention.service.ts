/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/scheduler-job/src/services/progress-retention.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-006-BE-01
 * @story US-CUS02-006
 * @contract none (timed job)
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS02-006-BE-01 | US-CUS02-006 | none (timed job) | criteria AC-SEC-CUS-02-X-06
 * @class ProgressRetentionJob
 * @owasp A09 AC-SEC-CUS-02-X-06
 * Control (A09): Retention removal writes an audit entry with what, when and result [Reuse AuditWriter.record (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform removes progress after the tenant's retention period. In short: for each tenant RetentionPolicy.cutoffFor (TenantSettingsPort.retentionDays); if none is set do nothing.
 * @dependencies RetentionPolicy.cutoffFor (ST-CUS02-006-BE-02); TenantSettingsPort.retentionDays (other epic or framework); ProgressRepository.deleteOlderThan (ST-CUS02-004-BE-05); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressRetentionJob {

  /**
   * @story US-CUS02-006  @contract none (timed job)  @subtask ST-CUS02-006-BE-01
   * In plain words: for each tenant RetentionPolicy.cutoffFor (TenantSettingsPort.retentionDays); if none is set do nothing.
   * @dependencies RetentionPolicy.cutoffFor (ST-CUS02-006-BE-02); TenantSettingsPort.retentionDays (other epic or framework); ProgressRepository.deleteOlderThan (ST-CUS02-004-BE-05); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  run(): void {
    // TODO: 1 For each tenant RetentionPolicy.cutoffFor (TenantSettingsPort.retentionDays); if none is
    //       set do nothing.
    // TODO: 2 Inside the tenant, in batches and one transaction per batch,
    //       ProgressRepository.deleteOlderThan(cutoff).
    // TODO: 3 AuditWriter.record one entry per run and tenant: what, when, result.
    // TODO: 4 A failed batch is logged (masked) and raises RetentionFailedException for that tenant
    //       only.
    // TODO: 5 A customer signing in afterwards sees a fresh start.
  }
}
