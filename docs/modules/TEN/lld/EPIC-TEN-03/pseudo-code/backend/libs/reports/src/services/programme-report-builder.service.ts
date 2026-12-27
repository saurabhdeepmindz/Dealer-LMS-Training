/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/programme-report-builder.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-006-BE-06
 * @story US-TEN03-006
 * @contract none
 * @slice 6  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN03-006-BE-06 | US-TEN03-006 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeReportBuilder
 * In plain words: Does one job of the story: platform builds the programme reports and shows each figure against its target (phase 1). In short: read the source figures for the tenant, dealer and period (ProgrammeReportRepository.completion, assessmentResults, AwarenessFiguresPort.figures, RewardDistributionPort.countByTier).
 * @dependencies ProgrammeReportRepository.completion (ST-TEN03-006-BE-05); ProgrammeReportRepository.assessmentResults (ST-TEN03-006-BE-05); AwarenessFiguresPort.figures (ST-TEN03-006-BE-01); RewardDistributionPort.countByTier (ST-TEN03-006-BE-02); GroupComparison.compare (ST-TEN03-001-BE-06); TargetReaderPort.targetsFor (ST-TEN03-006-BE-03); DashboardPeriodPolicy.resolve (ST-TEN03-001-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeReportBuilder {

  /**
   * @story US-TEN03-006  @contract none  @subtask ST-TEN03-006-BE-06
   * In plain words: read the source figures for the tenant, dealer and period (ProgrammeReportRepository.completion, assessmentResults, AwarenessFiguresPort.figures, RewardDistributionPort.countByTier).
   * @dependencies ProgrammeReportRepository.completion (ST-TEN03-006-BE-05); ProgrammeReportRepository.assessmentResults (ST-TEN03-006-BE-05); AwarenessFiguresPort.figures (ST-TEN03-006-BE-01); RewardDistributionPort.countByTier (ST-TEN03-006-BE-02); GroupComparison.compare (ST-TEN03-001-BE-06); TargetReaderPort.targetsFor (ST-TEN03-006-BE-03); DashboardPeriodPolicy.resolve (ST-TEN03-001-BE-02)
   */
  build(): void {
    // TODO: 1 Read the source figures for the tenant, dealer and period
    //       (ProgrammeReportRepository.completion, assessmentResults, AwarenessFiguresPort.figures,
    //       RewardDistributionPort.countByTier).
    // TODO: 2 Group by pilot and control (GroupComparison.compare).
    // TODO: 3 Join the agreed target of each figure (TargetReaderPort.targetsFor; none until agreed).
    // TODO: 4 Return the figures, each against its target; figures are of the own tenant only (tenant
    //       filter) and carry no mobile number.
    // TODO: 5 An export of a report uses the export job of slice 5 with the extra report type
    //       (TBD-TEN03-02)
  }
}
