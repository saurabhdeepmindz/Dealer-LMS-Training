/**
 * @file    index.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-18
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the public door of the assessment library gives other code the module, the services, the policies, the ports with their stand-ins, the exceptions and the answer types; it does not give the repositories or the models (rule B3), and the library does not import the certificate library.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import * as door from './index.js';

describe('the public door of the assessment library', () => {
  it('gives the module, the services and the policies', () => {
    for (const name of ['AssessmentModule', 'ASSESSMENT_TOKENS', 'AssessmentSettingsReader', 'QuestionPicker', 'AttemptSummaryService', 'QuizDrawService', 'ScoringService', 'LessonRevisitBuilder', 'SubmitAttemptService', 'ResultService', 'AttemptTransitions', 'RetryPolicy', 'PassMarkPolicy', 'PublishedQuestionAdapter']) {
      expect(door, name).toHaveProperty(name);
    }
  });

  it('gives the exceptions and the status values', () => {
    for (const name of ['NotEnoughQuestionsException', 'TriesUsedException', 'AttemptSubmittedException', 'AttemptNotFoundException', 'AttemptStatus', 'ATTEMPT_STATUSES', 'isAttemptStatus', 'SETTING_RANGES', 'isAssessmentSettings']) {
      expect(door, name).toHaveProperty(name);
    }
  });

  it('gives the ports with their guards and their stand-ins', () => {
    for (const name of ['isQuestionReaderPort', 'isStageCompletionReaderPort', 'isLessonTitleReaderPort', 'isCertificateIssuerPort', 'AssessmentPortStandIns', 'InMemoryAssessmentSettingsSource', 'InMemoryQuestionReader', 'InMemoryCertificateIssuer']) {
      expect(door, name).toHaveProperty(name);
    }
  });

  it('does not give the repositories or the models', () => {
    for (const name of ['QuizAttemptRepository', 'QuizAnswerRepository', 'QuizAttemptLessonRepository', 'DatabaseQuizAttemptRepository', 'InMemoryQuizAttemptRepository', 'QuizAttempt', 'QuizAnswer', 'QuizAttemptLesson']) {
      expect(door, name).not.toHaveProperty(name);
    }
  });

  it('never imports the certificate library (the app binds the certificate door)', () => {
    const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : f.endsWith('.ts') && !f.endsWith('.spec.ts') ? [join(dir, f)] : []));
    const offenders = walk(__dirname).filter((f) => /@libs\/certificates|libs\/certificates/.test(readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });
});
