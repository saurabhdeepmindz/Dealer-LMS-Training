/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/module.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-17
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action extend  @kind module
 */
import { Module } from '@nestjs/common';
import type { Provider } from '@nestjs/common';
import { PublishedQuestionAdapter } from './adapters/published-question.adapter.js';
import { AttemptTransitions } from './policies/attempt-transitions.policy.js';
import { PassMarkPolicy } from './policies/pass-mark.policy.js';
import { RetryPolicy } from './policies/retry.policy.js';
import { QuizAnswerRepository } from './repositories/quiz-answer/contract.js';
import { QuizAttemptRepository } from './repositories/quiz-attempt/contract.js';
import { QuizAttemptLessonRepository } from './repositories/quiz-attempt-lesson/contract.js';
import { AssessmentSettingsReader } from './services/assessment-settings-reader.service.js';
import { AttemptSummaryService } from './services/attempt-summary.service.js';
import { LessonRevisitBuilder } from './services/lesson-revisit-builder.service.js';
import { QuestionPicker } from './services/question-picker.service.js';
import { QuizDrawService } from './services/quiz-draw.service.js';
import { ResultService } from './services/result.service.js';
import { ScoringService } from './services/scoring.service.js';
import { SubmitAttemptService } from './services/submit-attempt.service.js';

/** The names of the doors the app gives this library; the repositories are given by their own contract classes. */
export const ASSESSMENT_TOKENS = Object.freeze({
  SETTINGS_SOURCE: 'ASM_SETTINGS_SOURCE',
  SETTINGS_DEFAULTS: 'ASM_SETTINGS_DEFAULTS',
  QUESTION_SOURCE: 'ASM_QUESTION_SOURCE',
  QUESTION_READER: 'ASM_QUESTION_READER',
  CUSTOMER_DEALER: 'ASM_CUSTOMER_DEALER',
  STAGE_READER: 'ASM_STAGE_READER',
  TITLE_READER: 'ASM_TITLE_READER',
  CERTIFICATE_ISSUER: 'ASM_CERTIFICATE_ISSUER',
  RANDOM: 'ASM_RANDOM',
  TRANSACTION: 'ASM_TRANSACTION',
  TRANSITION_POLICY: 'ASM_TRANSITION_POLICY',
  SECURITY_EVENTS: 'ASM_SECURITY_EVENTS',
  AUDIT: 'ASM_AUDIT',
  CLOCK: 'ASM_CLOCK',
  NEW_ID: 'ASM_NEW_ID',
} as const);

const T = ASSESSMENT_TOKENS;

type Make = (...args: never[]) => unknown;
const made = (provide: unknown, inject: unknown[], useFactory: Make): Provider => ({ provide, useFactory, inject }) as Provider;

const PROVIDERS: Provider[] = [
  made(T.QUESTION_READER, [T.QUESTION_SOURCE], (source: never) => new PublishedQuestionAdapter(source)),
  made(RetryPolicy, [], () => new RetryPolicy()),
  made(PassMarkPolicy, [], () => new PassMarkPolicy()),
  made(AttemptTransitions, [T.TRANSITION_POLICY], (policy: never) => new AttemptTransitions(policy)),
  made(AssessmentSettingsReader, [T.SETTINGS_SOURCE, T.SETTINGS_DEFAULTS], (source: never, defaults: never) => new AssessmentSettingsReader(source, defaults)),
  made(QuestionPicker, [T.RANDOM], (random: never) => new QuestionPicker(random)),
  made(ScoringService, [T.QUESTION_READER], (questions: never) => new ScoringService(questions)),
  made(LessonRevisitBuilder, [T.QUESTION_READER], (questions: never) => new LessonRevisitBuilder(questions)),
  made(
    AttemptSummaryService,
    [AssessmentSettingsReader, T.QUESTION_READER, QuizAttemptRepository, QuizAnswerRepository, RetryPolicy, T.SECURITY_EVENTS, T.CLOCK],
    (settings: never, questions: never, attempts: never, answers: never, retry: never, events: never, now: never) => new AttemptSummaryService({ settings, questions, attempts, answers, retry, events, now }),
  ),
  made(
    QuizDrawService,
    [AssessmentSettingsReader, RetryPolicy, T.QUESTION_READER, QuestionPicker, QuizAttemptRepository, QuizAnswerRepository, T.TRANSACTION, AttemptTransitions, T.AUDIT, T.NEW_ID, T.CLOCK, T.CUSTOMER_DEALER],
    (settings: never, retry: never, questions: never, picker: never, attempts: never, answers: never, transaction: never, transitions: never, audit: never, newId: never, now: never, dealers: never) =>
      new QuizDrawService({ settings, retry, questions, picker, attempts, answers, transaction, transitions, audit, newId, now, dealers }),
  ),
  made(
    SubmitAttemptService,
    [QuizAttemptRepository, QuizAnswerRepository, QuizAttemptLessonRepository, ScoringService, PassMarkPolicy, LessonRevisitBuilder, T.STAGE_READER, T.CERTIFICATE_ISSUER, T.TRANSACTION, AttemptTransitions, T.AUDIT, T.NEW_ID, T.CLOCK],
    (attempts: never, answers: never, lessons: never, scoring: never, passMark: never, revisit: never, stages: never, certificates: never, transaction: never, transitions: never, audit: never, newId: never, now: never) =>
      new SubmitAttemptService({ attempts, answers, lessons, scoring, passMark, revisit, stages, certificates, transaction, transitions, audit, newId, now }),
  ),
  made(
    ResultService,
    [QuizAttemptRepository, QuizAttemptLessonRepository, T.TITLE_READER, T.CERTIFICATE_ISSUER],
    (attempts: never, lessons: never, titles: never, certificates: never) => new ResultService({ attempts, lessons, titles, certificates }),
  ),
];

/**
 * Class RTM: ST-CUS06-007-BE-17 | US-CUS06-007 | none | criteria none of its own (platform controls apply)
 * @class AssessmentModule
 * In plain words: Nest module of the assessment library: builds the policies and services from the repositories and the named doors the app gives it, and exports the services. It does not import the certificate library: the app binds the certificate door.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Module({
  providers: PROVIDERS,
  exports: [AssessmentSettingsReader, QuestionPicker, AttemptSummaryService, QuizDrawService, ScoringService, LessonRevisitBuilder, SubmitAttemptService, ResultService, AttemptTransitions, RetryPolicy, PassMarkPolicy, T.QUESTION_READER],
})
export class AssessmentModule {}
