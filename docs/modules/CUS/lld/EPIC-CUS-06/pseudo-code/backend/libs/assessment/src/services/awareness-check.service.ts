/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/awareness-check.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-009-BE-01
 * @story US-CUS06-009
 * @contract TBD-CUS06-08
 * @slice 9  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS06-009-BE-01 | US-CUS06-009 | TBD-CUS06-08 | criteria none of its own (platform controls apply)
 * @class AwarenessCheckService
 * In plain words: Does one job of the story: platform keeps the five awareness questions asked before, after and 30 days after (later phase). In short: work out the due moment (before the programme, after it, 30 days after) from the customer's dates.
 * @dependencies AwarenessQuestionReaderPort.five (ST-CUS06-009-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AwarenessCheckService {

  /**
   * @story US-CUS06-009  @contract TBD-CUS06-08  @subtask ST-CUS06-009-BE-01
   * In plain words: work out the due moment (before the programme, after it, 30 days after) from the customer's dates.
   * @dependencies AwarenessQuestionReaderPort.five (ST-CUS06-009-BE-02)
   */
  dueMoment(): void {
    // TODO: 1 Work out the due moment (before the programme, after it, 30 days after) from the
    //       customer's dates.
    // TODO: 2 AwarenessQuestionReaderPort.five.
    // TODO: 3 Store the answers with the moment (AwarenessMomentInvalidException for a moment that is
    //       not due).
    // TODO: 4 figures: counts per moment for the reports epic. FR-032 is not in the team's feature
    //       list; the customer must accept or remove it.
  }

  /**
   * @story US-CUS06-009  @contract TBD-CUS06-08  @subtask ST-CUS06-009-BE-01
   * In plain words: gives the five awareness questions for the due moment
   * @dependencies AwarenessQuestionReaderPort.five (ST-CUS06-009-BE-02)
   */
  questions(): void {
    // TODO: 1 Return the same five questions for every moment (before, after, 30 days after) through
    //       AwarenessQuestionReaderPort.five.
    // TODO: 2 Later phase (TBD-CUS06-08): no screen and no route exist yet.
  }

  /**
   * @story US-CUS06-009  @contract TBD-CUS06-08  @subtask ST-CUS06-009-BE-01
   * In plain words: work out the due moment (before the programme, after it, 30 days after) from the customer's dates.
   * @dependencies AwarenessQuestionReaderPort.five (ST-CUS06-009-BE-02)
   */
  record(): void {
    // TODO: 1 Work out the due moment (before the programme, after it, 30 days after) from the
    //       customer's dates.
    // TODO: 2 AwarenessQuestionReaderPort.five.
    // TODO: 3 Store the answers with the moment (AwarenessMomentInvalidException for a moment that is
    //       not due).
    // TODO: 4 figures: counts per moment for the reports epic. FR-032 is not in the team's feature
    //       list; the customer must accept or remove it.
  }

  /**
   * @story US-CUS06-009  @contract TBD-CUS06-08  @subtask ST-CUS06-009-BE-01
   * In plain words: makes the counts per moment for the reports epic
   * @dependencies none
   */
  figures(): void {
    // TODO: 1 Count the stored answers per moment, per dealer and for control dealers; the report
    //       screens belong to the reports epic (FR-043).
    // TODO: 2 FR-032 is not in the team's feature list; the customer must accept or remove it (P-3).
  }
}
