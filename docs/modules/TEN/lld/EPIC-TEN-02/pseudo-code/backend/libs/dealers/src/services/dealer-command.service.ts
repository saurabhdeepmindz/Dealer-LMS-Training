/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-command.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-002-BE-04
 * @story US-TEN02-002
 * @contract API-NET-02, API-NET-03
 * @slice 2  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN02-002-BE-04 | US-TEN02-002 | API-NET-02, API-NET-03 | criteria AC-SEC-TEN02-35-11
 * @class DealerCommandService
 * @owasp A09 AC-SEC-TEN02-35-11
 * Control (A09): Create, edit, activate, deactivate and QR code read each write an audit entry with who, what, when and result [Reuse AuditWriter.record (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform adds and edits a dealer (phase 1). In short: validate code format (DealerCodePolicy.assertFormat); in one transaction (TransactionHelper.run) check the code is new in the tenant (assertUnique), insert the dealer as Active ...
 * @dependencies DealerCodePolicy (ST-TEN02-002-BE-01); DealerRepository.insert (ST-TEN02-001-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); DealerRepository.findById (ST-TEN02-001-BE-04); DealerRepository.update (ST-TEN02-001-BE-04); DealerGroupPolicy.assertGroup (ST-TEN02-001-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerCommandService {

  /**
   * @story US-TEN02-002  @contract API-NET-02, API-NET-03  @subtask ST-TEN02-002-BE-04
   * In plain words: validate code format (DealerCodePolicy.assertFormat); in one transaction (TransactionHelper.run) check the code is new in the tenant (assertUnique), insert the dealer as Active ...
   * @dependencies DealerCodePolicy (ST-TEN02-002-BE-01); DealerRepository.insert (ST-TEN02-001-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  create(): void {
    // TODO: Validate code format (DealerCodePolicy.assertFormat); in one transaction
    //       (TransactionHelper.run) check the code is new in the tenant (assertUnique), insert the dealer as
    //       Active (DealerRepository.insert), write the audit entry with who, what, when and result
    //       (AuditWriter.record); on any failure the transaction is undone and the standard error is
    //       returned (ActionFailedException)
  }

  /**
   * @story US-TEN02-002  @contract API-NET-02, API-NET-03  @subtask ST-TEN02-002-BE-04
   * In plain words: read the dealer of the tenant (not found for another tenant); change name, city or group only (the code is never edited); check group on the tenant list (DealerGroupPolicy.assertGroup); ...
   * @dependencies DealerRepository.findById (ST-TEN02-001-BE-04); DealerRepository.update (ST-TEN02-001-BE-04); DealerGroupPolicy.assertGroup (ST-TEN02-001-BE-08); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  update(): void {
    // TODO: Read the dealer of the tenant (not found for another tenant); change name, city or group
    //       only (the code is never edited); check group on the tenant list (DealerGroupPolicy.assertGroup);
    //       write and audit in one transaction
  }
}
