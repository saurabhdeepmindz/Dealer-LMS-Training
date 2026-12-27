/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-data-eraser.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-006-BE-02
 * @story US-TNT01-006
 * @contract none
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT01-006-BE-02 | US-TNT01-006 | none | criteria AC-SEC-TNT01-44-06
 * @class TenantDataEraser
 * @owasp A02 AC-SEC-TNT01-44-06
 * Control (A02): An offboarded tenant's customer data and keys are deleted on the due date; backups do not keep personal data beyond the period [New: repeatable erasure steps per library; backup expiry is a foundation setting walked through in the runbook (epic-specific)]
 * In plain words: Deletes the customer data and keys of an offboarded tenant, step by step.
 * @dependencies TenantErasureStepPort.erase (ST-TNT01-006-BE-03); SecretsStorePort.remove (other epic or framework); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantDataEraser {

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-02
   * In plain words: delete customer data, progress, coupons and the tenant's keys (provider keys through SecretsStorePort.remove of LLD-EPIC-TNT-02); no personal data of customers stays in backups beyond ...
   * @dependencies TenantErasureStepPort.erase (ST-TNT01-006-BE-03); SecretsStorePort.remove (other epic or framework)
   */
  eraseStep(): void {
    // TODO: Delete customer data, progress, coupons and the tenant's keys (provider keys through
    //       SecretsStorePort.remove of LLD-EPIC-TNT-02); no personal data of customers stays in backups
    //       beyond the stated retention period (backup expiry is set by the platform foundation epic and
    //       walked through in the runbook).
  }

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-02
   * In plain words: marks the tenant as deleted
   * @dependencies AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  markDeleted(): void {
    // TODO: Set deletedAt on the offboarding record; the record and the history stay (only the
    //       customer data goes); AuditWriter.record the result; running again changes nothing.
  }
}
