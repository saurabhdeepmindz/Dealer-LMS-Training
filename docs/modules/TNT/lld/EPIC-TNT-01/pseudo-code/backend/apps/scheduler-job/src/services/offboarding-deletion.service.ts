/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/scheduler-job/src/services/offboarding-deletion.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-006-BE-01
 * @story US-TNT01-006
 * @contract none
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT01-006-BE-01 | US-TNT01-006 | none | criteria none of its own (platform controls apply)
 * @class OffboardingDeletionJob
 * In plain words: Does one job of the story: platform deletes an offboarded tenant's customer data and keys on the due date (phase 1). In short: select Offboarded tenants whose deletion date has passed and are not marked deleted (OffboardingRecordRepository.find).
 * @dependencies OffboardingRecordRepository.find (ST-TNT01-005-BE-05); TenantDeletionStepRepository.isDone (ST-TNT01-006-BE-05); TenantDataEraser.eraseStep (ST-TNT01-006-BE-02); TenantDataEraser.markDeleted (ST-TNT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OffboardingDeletionJob {

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-01
   * In plain words: select Offboarded tenants whose deletion date has passed and are not marked deleted (OffboardingRecordRepository.find).
   * @dependencies OffboardingRecordRepository.find (ST-TNT01-005-BE-05); TenantDeletionStepRepository.isDone (ST-TNT01-006-BE-05); TenantDataEraser.eraseStep (ST-TNT01-006-BE-02); TenantDataEraser.markDeleted (ST-TNT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  run(): void {
    // TODO: 1 Select Offboarded tenants whose deletion date has passed and are not marked deleted
    //       (OffboardingRecordRepository.find).
    // TODO: 2 For each registered TenantErasureStepPort: skip when
    //       TenantDeletionStepRepository.isDone, else TenantDataEraser.eraseStep; each step can be run again
    //       without harm.
    // TODO: 3 When all steps are done TenantDataEraser.markDeleted (the record and the history stay)
    //       and AuditWriter.record.
  }
}
