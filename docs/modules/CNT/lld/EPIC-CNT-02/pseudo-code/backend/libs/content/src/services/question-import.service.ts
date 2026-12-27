/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-import.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-004-BE-01
 * @story US-CNT02-004
 * @contract none (internal)
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-004-BE-01 | US-CNT02-004 | none (internal) | criteria AC-SEC-CNT02-40-03, AC-SEC-CNT02-40-10
 * @class QuestionImportService
 * @owasp A04 AC-SEC-CNT02-40-10
 * @owasp A08 AC-SEC-CNT02-40-03
 * Control (A04): A file over the limit or many files sent quickly are limited with the standard error [Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01)]
 * Control (A08): A file that is not a spreadsheet by content, too large, unsafe name or damaged is refused and nothing is saved [Reuse FileChecker.check (LLD-EPIC-PLT-01) through StoredFileLinkChecker.assertOwnedAccepted (LLD-EPIC-CNT-01)]
 * In plain words: Starts an import check and reads its report.
 * @dependencies StoredFileLinkChecker.assertOwnedAccepted (other epic or framework); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); QuestionImportRepository.insert (ST-CNT02-004-BE-08); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); QueuePort.send (other epic or framework); JobStatusService.start (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionImportService {

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-01
   * In plain words: starts the check of a file
   * @dependencies StoredFileLinkChecker.assertOwnedAccepted (other epic or framework); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); QuestionImportRepository.insert (ST-CNT02-004-BE-08); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); QueuePort.send (other epic or framework); JobStatusService.start (other epic or framework)
   */
  startCheck(): void {
    // TODO: 1 StoredFileLinkChecker.assertOwnedAccepted for the spreadsheet and the optional zip;
    //       RequestLimitsPolicy.assertWithin on the size.
    // TODO: 2 In one transaction QuestionImportRepository.insert (Received), write the audit entry and
    //       send question-import.check through QueuePort; return the import id.
  }

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-01
   * In plain words: reads the report of an import
   * @dependencies none
   */
  report(): void {
    // TODO: Read the import of the tenant (another tenant's id is not found); return the state, counts
    //       and findings with Cache-Control no-store.
  }
}
