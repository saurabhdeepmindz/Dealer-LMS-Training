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
