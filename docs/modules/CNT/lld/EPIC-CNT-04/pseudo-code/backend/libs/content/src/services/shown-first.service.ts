/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/shown-first.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-004-BE-03
 * @story US-CNT04-004
 * @contract none (internal)
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT04-004-BE-03 | US-CNT04-004 | none (internal) | criteria AC-SEC-CNT04-48-11
 * @class ShownFirstService
 * In plain words: Keeps the questions shown first (at most 8).
 * @dependencies ShownFirstRepository.listFor (ST-CNT04-004-BE-02); AnswerVideoRepository.findPublished (ST-CNT04-001-BE-02); ShownFirstRepository.replaceAll (ST-CNT04-004-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); ShownFirstRepository.dropVideo (ST-CNT04-004-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShownFirstService {

  /**
   * @story US-CNT04-004  @contract none (internal)  @subtask ST-CNT04-004-BE-03
   * In plain words: reads the list
   * @dependencies ShownFirstRepository.listFor (ST-CNT04-004-BE-02)
   */
  read(): void {
    // TODO: ShownFirstRepository.listFor with the tenant condition, in position order.
  }

  /**
   * @story US-CNT04-004  @contract none (internal)  @subtask ST-CNT04-004-BE-03
   * In plain words: AnswerVideoRepository.findPublished for each id: published, linked, of the tenant (else refuse).
   * @dependencies AnswerVideoRepository.findPublished (ST-CNT04-001-BE-02); ShownFirstRepository.replaceAll (ST-CNT04-004-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  replace(): void {
    // TODO: 1 AnswerVideoRepository.findPublished for each id: published, linked, of the tenant (else
    //       refuse).
    // TODO: 2 Count is 8 or less.
    // TODO: 3 In one TransactionHelper.run: ShownFirstRepository.replaceAll (the list is replaced as a
    //       whole) and AuditWriter.record with the old and new list (old and new state).
  }

  /**
   * @story US-CNT04-004  @contract none (internal)  @subtask ST-CNT04-004-BE-03
   * In plain words: drops a video from the list
   * @dependencies ShownFirstRepository.dropVideo (ST-CNT04-004-BE-02)
   */
  dropVideo(): void {
    // TODO: ShownFirstRepository.dropVideo in the caller's transaction; positions are closed up
    //       (suggested).
  }
}
