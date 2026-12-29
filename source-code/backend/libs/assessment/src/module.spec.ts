/**
 * @file    module.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-17
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the assessment module builds the services of the library from the repositories and the named doors it is given, and exports them; given the in-memory stand-ins it starts an attempt, submits it and reads the result, so the wiring (not only each class) is proved.
 */
import 'reflect-metadata';
import { StatusTransitionPolicy } from '@libs/core';
import { Global, Module } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { AssessmentConfig } from '../../../config/assessment.js';
import { ASSESSMENT_TOKENS, AssessmentModule } from './module.js';
import { InMemoryAssessmentSettingsSource, AssessmentPortStandIns } from './ports/assessment-ports.fakes.js';
import { PublishedQuestionAdapter } from './adapters/published-question.adapter.js';
import { InMemoryQuizAnswerRepository, QuizAnswerRepository } from './repositories/quiz-answer/index.js';
import { InMemoryQuizAttemptRepository, QuizAttemptRepository } from './repositories/quiz-attempt/index.js';
import { InMemoryQuizAttemptLessonRepository, QuizAttemptLessonRepository } from './repositories/quiz-attempt-lesson/index.js';
import { AssessmentSettingsReader } from './services/assessment-settings-reader.service.js';
import { AttemptSummaryService } from './services/attempt-summary.service.js';
import { LessonRevisitBuilder } from './services/lesson-revisit-builder.service.js';
import { QuestionPicker } from './services/question-picker.service.js';
import { QuizDrawService } from './services/quiz-draw.service.js';
import { ResultService } from './services/result.service.js';
import { ScoringService } from './services/scoring.service.js';
import { SubmitAttemptService } from './services/submit-attempt.service.js';

const T = ASSESSMENT_TOKENS;
const NOW = new Date('2027-01-10T10:00:00.000Z');
const stand = new AssessmentPortStandIns();
stand.questionReader().seed('t1', Array.from({ length: 12 }, (_, i) => ({ questionId: `q-${i + 1}`, version: 1, lessonId: `l-${(i % 2) + 1}`, vehicleType: 'generic', language: 'en', text: 'T', options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 1 as const })));
stand.stageCompletion().seed('t1', 'u1', []);
stand.lessonTitles().seed('t1', 'en', [{ lessonId: 'l-1', title: 'Brakes' }, { lessonId: 'l-2', title: 'Tyres' }]);
stand.certificateIssuer().seed('t1', 'u1', { certificateId: 'cert-1', serial: 'CERT-1' });
const attempts = new InMemoryQuizAttemptRepository();
const audit: unknown[] = [];

@Global()
@Module({
  providers: [
    { provide: QuizAttemptRepository, useValue: attempts },
    { provide: QuizAnswerRepository, useValue: new InMemoryQuizAnswerRepository((t, id) => attempts.customerOf(t, id)) },
    { provide: QuizAttemptLessonRepository, useValue: new InMemoryQuizAttemptLessonRepository() },
    { provide: T.SETTINGS_SOURCE, useValue: new InMemoryAssessmentSettingsSource() },
    { provide: T.SETTINGS_DEFAULTS, useValue: new AssessmentConfig({}).defaults() },
    { provide: T.QUESTION_SOURCE, useValue: stand.questionReader() },
    { provide: T.CUSTOMER_DEALER, useValue: { dealerOf: async () => undefined } },
    { provide: T.STAGE_READER, useValue: stand.stageCompletion() },
    { provide: T.TITLE_READER, useValue: stand.lessonTitles() },
    { provide: T.CERTIFICATE_ISSUER, useValue: stand.certificateIssuer() },
    { provide: T.RANDOM, useValue: { bytes: (n: number) => Buffer.alloc(n, 9) } },
    { provide: T.TRANSACTION, useValue: { run: <R>(work: () => Promise<R>) => work() } },
    { provide: T.TRANSITION_POLICY, useValue: new StatusTransitionPolicy() },
    { provide: T.SECURITY_EVENTS, useValue: { emit: () => undefined } },
    { provide: T.AUDIT, useValue: { record: async (e: unknown) => { audit.push(e); } } },
    { provide: T.CLOCK, useValue: () => NOW },
    { provide: T.NEW_ID, useValue: (() => { let n = 0; return () => `id-${++n}`; })() },
  ],
  exports: [QuizAttemptRepository, QuizAnswerRepository, QuizAttemptLessonRepository, T.SETTINGS_SOURCE, T.SETTINGS_DEFAULTS, T.QUESTION_SOURCE, T.CUSTOMER_DEALER, T.STAGE_READER, T.TITLE_READER, T.CERTIFICATE_ISSUER, T.RANDOM, T.TRANSACTION, T.TRANSITION_POLICY, T.SECURITY_EVENTS, T.AUDIT, T.CLOCK, T.NEW_ID],
})
class DoorsModule {}

const compile = () => Test.createTestingModule({ imports: [DoorsModule, AssessmentModule] }).compile();

describe('AssessmentModule', () => {
  it('builds and exports the services of the library from the doors it is given', async () => {
    const ref = await compile();
    for (const cls of [AssessmentSettingsReader, QuestionPicker, AttemptSummaryService, QuizDrawService, ScoringService, LessonRevisitBuilder, SubmitAttemptService, ResultService]) {
      expect(ref.get(cls, { strict: false }), cls.name).toBeInstanceOf(cls);
    }
  });

  it('binds the question door to the adapter over the question source', async () => {
    const ref = await compile();
    expect(ref.get(T.QUESTION_READER, { strict: false })).toBeInstanceOf(PublishedQuestionAdapter);
  });

  it('wires the services together: start, submit and read the result', async () => {
    const ref = await compile();
    const started = await ref.get(QuizDrawService, { strict: false }).start('t1', 'u1', 'en');
    expect(started.questions).toHaveLength(10);
    const done = await ref.get(SubmitAttemptService, { strict: false }).submit('t1', 'u1', started.attemptId, { answers: started.questions.map((q) => ({ questionId: q.questionId, option: 1 as const })) });
    expect(done).toMatchObject({ passed: true, correct: 10, certificate: { serial: 'CERT-1' } });
    const read = await ref.get(ResultService, { strict: false }).read('t1', 'u1', started.attemptId);
    expect(read).toMatchObject({ passed: true, total: 10, passMarkPct: 70 });
    expect(audit).toHaveLength(2);
  });

  it('gives a summary of passed after the pass', async () => {
    const ref = await compile();
    expect((await ref.get(AttemptSummaryService, { strict: false }).summarise('t1', 'u1')).status).toBe('PASSED');
  });
});
