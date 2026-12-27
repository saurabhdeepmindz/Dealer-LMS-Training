/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-status.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-003-BE-02
 * @story US-TEN02-003
 * @contract API-NET-04, API-NET-05
 * @slice 3  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN02-003-BE-02 | US-TEN02-003 | API-NET-04, API-NET-05 | criteria none of its own (platform controls apply)
 * @class DealerStatusService
 * In plain words: Does one job of the story: platform switches a dealer on or off (phase 1). In short: read the dealer of the tenant; check the step against the table (StatusTransitionPolicy.assertAllowed(DealerStatusTransitions.table, from, to); a repeat of the same state is ...
 * @dependencies DealerStatusTransitions.table (ST-TEN02-003-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); DealerRepository.setStatus (ST-TEN02-001-BE-04); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerStatusService {

  /**
   * @story US-TEN02-003  @contract API-NET-04, API-NET-05  @subtask ST-TEN02-003-BE-02
   * In plain words: switches a dealer on
   * @dependencies DealerStatusTransitions.table (ST-TEN02-003-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); DealerRepository.setStatus (ST-TEN02-001-BE-04); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  activate(): void {
    // TODO: 1 Read the dealer of the tenant; check the step Inactive to Active against
    //       DealerStatusTransitions.table (StatusTransitionPolicy.assertAllowed; a repeat is
    //       IllegalTransitionException, 409).
    // TODO: 2 In one transaction (TransactionHelper.run) set the status with
    //       DealerRepository.setStatus and write the audit entry with from and to (AuditWriter.record);
    //       return the dealer.
    // TODO: 3 No customer record is touched.
  }

  /**
   * @story US-TEN02-003  @contract API-NET-04, API-NET-05  @subtask ST-TEN02-003-BE-02
   * In plain words: read the dealer of the tenant; check the step against the table (StatusTransitionPolicy.assertAllowed(DealerStatusTransitions.table, from, to); a repeat of the same state is ...
   * @dependencies DealerRepository.setStatus (ST-TEN02-001-BE-04); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  deactivate(): void {
    // TODO: Read the dealer of the tenant; check the step against the table
    //       (StatusTransitionPolicy.assertAllowed(DealerStatusTransitions.table, from, to); a repeat of the
    //       same state is IllegalTransitionException, 409); in one transaction set the status and write the
    //       audit entry with from and to (AuditWriter.record); return the dealer. The QR code keeps working:
    //       the welcome entry now shows the inactive state; no customer record is touched
  }
}
