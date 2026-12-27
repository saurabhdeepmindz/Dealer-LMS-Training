/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-import.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-08
 * @story US-INT02-008
 * @contract none
 * @slice 8  @action TransactionHelper, OutboxWriter, IdempotencyRecordRepository  @kind service
 */

/**
 * Class RTM: ST-INT02-008-BE-08 | US-INT02-008 | none | criteria none of its own (platform controls apply)
 * @class CustomerImportService
 * In plain words: Does one job of the story: tenant Administrator sends a customer file and the import starts as a job (Later phase). In short: TransactionHelper.run: insert customer_import in state running (CustomerImportStatePolicy allows none to running only), write the queue message with OutboxWriter.add in the same ...
 * @dependencies TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); CustomerImportRepository.insert (ST-INT02-008-BE-10); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); CustomerImportStatePolicy.assertAllowed (ST-INT02-008-BE-07); IntegrationAuditRecorder.record (ST-INT02-003-BE-06); JobStatusService.start (LLD-EPIC-PLT-02) (other epic or framework); CustomerImportStatePolicy (ST-INT02-008-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerImportService {

  /**
   * @story US-INT02-008  @contract none  @subtask ST-INT02-008-BE-08
   * In plain words: TransactionHelper.run: insert customer_import in state running (CustomerImportStatePolicy allows none to running only), write the queue message with OutboxWriter.add in the same ...
   * @dependencies TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); CustomerImportRepository.insert (ST-INT02-008-BE-10); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); CustomerImportStatePolicy.assertAllowed (ST-INT02-008-BE-07); IntegrationAuditRecorder.record (ST-INT02-003-BE-06); JobStatusService.start (LLD-EPIC-PLT-02) (other epic or framework)
   */
  start(): void {
    // TODO: 1 TransactionHelper.run: insert customer_import in state running
    //       (CustomerImportStatePolicy allows none to running only), write the queue message with
    //       OutboxWriter.add in the same transaction, IntegrationAuditRecorder.record (import start).
    // TODO: 2 JobStatusService.start(customer-import) gives the job id kept as job_ref
    //       (LLD-EPIC-PLT-02).
    // TODO: 3 Return the id.
    // TODO: 4 A change of state that is not an allowed step (for example finishing twice) is refused
    //       with IllegalTransitionException and the state is unchanged.
  }

  /**
   * @story US-INT02-008  @contract none  @subtask ST-INT02-008-BE-08
   * In plain words: check running to finished with CustomerImportStatePolicy; update the import with one conditional update (state still running) and set added, updated, refused and ended_at.
   * @dependencies CustomerImportStatePolicy (ST-INT02-008-BE-07)
   */
  markFinished(): void {
    // TODO: 1 Check running to finished with CustomerImportStatePolicy; update the import with one
    //       conditional update (state still running) and set added, updated, refused and ended_at.
    // TODO: 2 Write the audit entry 'import finished' with counts only.
  }

  /**
   * @story US-INT02-008  @contract none  @subtask ST-INT02-008-BE-08
   * In plain words: check running to failed; update with one conditional update and set a safe reason (no value of the file).
   * @dependencies none
   */
  markFailed(): void {
    // TODO: 1 Check running to failed; update with one conditional update and set a safe reason (no
    //       value of the file).
    // TODO: 2 Write the audit entry 'import failed'.
  }
}
