/**
 * @file    index.ts
 * @module  Assessment
 *
 * @description
 * Public exports of the assessment library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
export { AssessmentModule, ASSESSMENT_TOKENS } from './module.js';
export { AttemptStatus, ATTEMPT_STATUSES, isAttemptStatus } from './enums/attempt-status.enum.js';
export type { AttemptStatusValue } from './enums/attempt-status.enum.js';
export { SETTING_RANGES, inRange, isVehicleTypeList, isAssessmentSettings } from './interfaces/assessment-settings.interface.js';
export type { AssessmentSettings } from './interfaces/assessment-settings.interface.js';
export { AttemptTransitions } from './policies/attempt-transitions.policy.js';
export type { AttemptTransitionTable, TransitionAsserter } from './policies/attempt-transitions.policy.js';
export { PassMarkPolicy } from './policies/pass-mark.policy.js';
export { RetryPolicy } from './policies/retry.policy.js';
export type { TriesInput, TriesLeft } from './policies/retry.policy.js';
export { NotEnoughQuestionsException } from './errors/not-enough-questions.exception.js';
export { TriesUsedException } from './errors/tries-used.exception.js';
export { AttemptSubmittedException } from './errors/attempt-submitted.exception.js';
export { AttemptNotFoundException } from './errors/attempt-not-found.exception.js';
export { QUESTION_READER_METHODS, isQuestionRef, isDrawableQuestion, isQuestionView, isQuestionKey, isQuestionReaderPort } from './ports/question-reader.port.js';
export type { QuestionReaderPort, QuestionRef, DrawableQuestion, QuestionView, QuestionKey, VehicleTypes } from './ports/question-reader.port.js';
export { isOpenStageList, isStageCompletionReaderPort } from './ports/stage-completion-reader.port.js';
export type { StageCompletionReaderPort } from './ports/stage-completion-reader.port.js';
export type { CustomerDealerPort } from './ports/customer-dealer.port.js';
export { isLessonTitle, isLessonTitleReaderPort } from './ports/lesson-title-reader.port.js';
export type { LessonTitle, LessonTitleReaderPort } from './ports/lesson-title-reader.port.js';
export { isIssuedCertificate, isCertificateIssuerPort } from './ports/certificate-issuer.port.js';
export type { CertificateIssuerPort, IssuedCertificate } from './ports/certificate-issuer.port.js';
export { AssessmentPortStandIns, InMemoryQuestionReader, InMemoryStageCompletionReader, InMemoryLessonTitleReader, InMemoryCertificateIssuer, InMemoryPictureAddress, InMemoryAssessmentSettingsSource } from './ports/assessment-ports.fakes.js';
export type { SeededQuestion, PictureAddressDoor } from './ports/assessment-ports.fakes.js';
export { PublishedQuestionAdapter } from './adapters/published-question.adapter.js';
export type { PublishedQuestionSource } from './adapters/published-question.adapter.js';
export { AssessmentSettingsReader } from './services/assessment-settings-reader.service.js';
export type { AssessmentSettingsSource, RawAssessmentSettings } from './services/assessment-settings-reader.service.js';
export { QuestionPicker } from './services/question-picker.service.js';
export type { RandomBytes } from './services/question-picker.service.js';
export { AttemptSummaryService } from './services/attempt-summary.service.js';
export type { AttemptSummary, AttemptSummaryDeps } from './services/attempt-summary.service.js';
export { QuizDrawService } from './services/quiz-draw.service.js';
export type { DrawnQuestion, StartedAttempt, QuizDrawDeps } from './services/quiz-draw.service.js';
export { ScoringService } from './services/scoring.service.js';
export type { Score, ScoredAnswer } from './services/scoring.service.js';
export { LessonRevisitBuilder } from './services/lesson-revisit-builder.service.js';
export type { LessonToRevisit } from './services/lesson-revisit-builder.service.js';
export { SubmitAttemptService } from './services/submit-attempt.service.js';
export type { SubmitBody, SubmittedAnswer, SubmittedResult, SubmitAttemptDeps } from './services/submit-attempt.service.js';
export { ResultService } from './services/result.service.js';
export type { AttemptResult, LessonToLookAt, ResultDeps } from './services/result.service.js';
// @fix DEF-PLT-001
export { assessmentStorage } from './services/assessment-storage.js';
