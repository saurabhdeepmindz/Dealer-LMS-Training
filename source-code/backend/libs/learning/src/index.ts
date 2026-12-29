/**
 * @file    index.ts
 * @module  Learning
 *
 * @description
 * Public exports of the learning library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */
export { Progress, PROGRESS_STATES } from './models/progress.model.js';
export type { ProgressRow, ProgressState } from './models/progress.model.js';
export { isStageRefresh, isStageStates } from './ports/stage-state.port.js';
export type { NextStep, SavedStep, StageRefresh, StageRefreshInput, StageStateName, StageStatePort, StageStates, StageStatesInput, StageView } from './ports/stage-state.port.js';
export { isRewardList, isScoreList } from './ports/results.port.js';
export type { ResultsInput, ResultsPort, RewardView, ScoreView } from './ports/results.port.js';
export { isEarnedAnswer } from './ports/certificate-state.port.js';
export type { CertificateStateInput, CertificateStatePort } from './ports/certificate-state.port.js';
export { InMemoryStageState } from './ports/stage-state.fakes.js';
export type { SeededStage } from './ports/stage-state.fakes.js';
export { InMemoryResults } from './ports/results.fakes.js';
export type { SeededResults } from './ports/results.fakes.js';
export { InMemoryCertificateState } from './ports/certificate-state.fakes.js';
export { ProgressRepository, DatabaseProgressRepository, InMemoryProgressRepository } from './repositories/progress/index.js';
export { ProgressService } from './services/progress.service.js';
export type { ProgressRead, ProgressReadInput, ProgressServiceDeps } from './services/progress.service.js';
export { isLessonView } from './ports/lesson-reader.port.js';
export type { LessonFindInput, LessonReaderPort, LessonView } from './ports/lesson-reader.port.js';
export { InMemoryLessonReader } from './ports/lesson-reader.fakes.js';
export { LaterWinsPolicy } from './policies/later-wins.policy.js';
export type { IncomingStep, LaterWinsState, StoredStep } from './policies/later-wins.policy.js';
export { RetentionPolicy } from './policies/retention.policy.js';
export type { RetentionSettings } from './policies/retention.policy.js';
export { RetentionFailedException } from './errors/retention-failed.exception.js';
export { DEFAULT_STEP_RULES, ProgressSaveService } from './services/progress-save.service.js';
export type { LessonStepRules, ProgressSaveDeps, ProgressSaveInput, ProgressSaved } from './services/progress-save.service.js';
export { LATER_MODULE_KINDS, isLaterModule } from './interfaces/later-module.interface.js';
export type { LaterModule, LaterModuleAnswer, LaterModuleKind } from './interfaces/later-module.interface.js';
export { isProgrammeDefinition, isProgrammeStage } from './interfaces/programme-definition.interface.js';
export type { ProgrammeDefinition, ProgrammePart, ProgrammeStage } from './interfaces/programme-definition.interface.js';
export { isPublishedProgramme } from './ports/programme-source.port.js';
export type { ProgrammeSourceInput, ProgrammeSourcePort, PublishedProgramme } from './ports/programme-source.port.js';
export { isProgrammeSettings } from './ports/programme-settings.port.js';
export type { ProgrammeSettings, ProgrammeSettingsInput, ProgrammeSettingsPort } from './ports/programme-settings.port.js';
export { InMemoryProgrammeSource } from './ports/programme-source.fakes.js';
export { InMemoryProgrammeSettings } from './ports/programme-settings.fakes.js';
export { ModuleSwitchPolicy } from './policies/module-switch.policy.js';
export type { ModuleSwitchDeps } from './policies/module-switch.policy.js';
export { ModuleSwitchedOffException } from './errors/module-switched-off.exception.js';
export { ProgrammeNotFoundException } from './errors/programme-not-found.exception.js';
export { ProgrammeEtag } from './services/programme-etag.service.js';
export { ContentProgrammeSource } from './services/content-programme-source.service.js';
export type { ContentProgrammeSourceDeps, PublishedLesson, PublishedLessonReaderPort, PublishedStage, StageReaderPort } from './services/content-programme-source.service.js';
export { ProgrammeDefinitionService } from './services/programme-definition.service.js';
export type { FailClosed, ProgrammeAnswer, ProgrammeDefinitionDeps } from './services/programme-definition.service.js';
export { StageLockedException } from './errors/stage-locked.exception.js';
export { PolicyLookupException } from './errors/policy-lookup.exception.js';
export { ModelNotCoveredException } from './errors/model-not-covered.exception.js';
export type { ModelNotCoveredReason } from './errors/model-not-covered.exception.js';
export { StageTransitionTable } from './policies/stage-transition.table.js';
export { TipTransitionTable } from './policies/tip-transition.table.js';
export { StageState } from './models/stage-state.model.js';
export { TipState } from './models/tip-state.model.js';
export { StageStateRepository } from './repositories/stage-state/contract.js';
export { InMemoryStageStateRepository } from './repositories/stage-state/in-memory.fakes.js';
export { TipStateRepository } from './repositories/tip-state/contract.js';
export { InMemoryTipStateRepository } from './repositories/tip-state/in-memory.fakes.js';
export { TipStepPolicy } from './policies/tip-step.policy.js';
export { StageUnlockPolicy } from './policies/stage-unlock.policy.js';
export type { FailClosedRun, RefusalAudit, StageUnlockDeps } from './policies/stage-unlock.policy.js';
export { NextStepPicker } from './services/next-step-picker.service.js';
export { StageProgressService } from './services/stage-progress.service.js';
export type { StageProgressDeps, TransitionCheck } from './services/stage-progress.service.js';
export { LessonProgressService } from './services/lesson-progress.service.js';
export type { LessonProgressDeps } from './services/lesson-progress.service.js';
export { isVehicleModel, isVehicleModelContent } from './ports/vehicle-model-source.port.js';
export type { VehicleModel, VehicleModelContent, VehicleModelFindInput, VehicleModelPoint, VehicleModelSourceInput, VehicleModelSourcePort } from './ports/vehicle-model-source.port.js';
export { InMemoryVehicleModelSource } from './ports/vehicle-model-source.fakes.js';
export { VehicleModelCatalogue } from './services/vehicle-model-catalogue.service.js';
export type { CatalogueLimits, LessonModelChoice, VehicleModelListInput, VehicleModelPage, VehicleModelResolveInput } from './services/vehicle-model-catalogue.service.js';
export { LessonLockedException } from './errors/lesson-locked.exception.js';
export { StageNotCompleteException } from './errors/stage-not-complete.exception.js';
export { isAssessmentResult } from './ports/assessment-result.port.js';
export type { AssessmentResult, AssessmentResultInput, AssessmentResultPort } from './ports/assessment-result.port.js';
export { InMemoryAssessmentResult } from './ports/assessment-result.fakes.js';
export { ContentLessonReader } from './services/content-lesson-reader.service.js';
export type { ContentLessonReaderDeps, LessonTipSource } from './services/content-lesson-reader.service.js';
export { StageSummaryBuilder } from './services/stage-summary-builder.service.js';
export type { StageSummary, StageSummaryDeps, StageSummaryInput, SummaryNext, SummaryNextKind, SummaryStage } from './services/stage-summary-builder.service.js';
export { StageCompletionService } from './services/stage-completion.service.js';
export type { CompletionAuditEvent, StageCompletionDeps, StageCompletionInput } from './services/stage-completion.service.js';
export type { StageTipCounts } from './services/stage-progress.service.js';
// @fix DEF-PLT-001
export { DatabaseStageStateRepository } from './repositories/stage-state/database.js';
// @fix DEF-PLT-001
export { DatabaseTipStateRepository } from './repositories/tip-state/database.js';
