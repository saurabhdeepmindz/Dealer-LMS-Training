/**
 * @file    assessment-storage.ts
 * @module  Assessment
 * @fix     DEF-PLT-001
 *
 * In plain words: what the application must supply to AssessmentModule for storage, built on the tenant's database. The
 * repositories stay inside this library: the application hands these pairs to Nest and never names a repository.
 */
import type { TenantDatabase } from '@libs/database';
import { QuizAnswerRepository } from '../repositories/quiz-answer/contract.js';
import { DatabaseQuizAnswerRepository } from '../repositories/quiz-answer/database.js';
import { QuizAttemptLessonRepository } from '../repositories/quiz-attempt-lesson/contract.js';
import { DatabaseQuizAttemptLessonRepository } from '../repositories/quiz-attempt-lesson/database.js';
import { QuizAttemptRepository } from '../repositories/quiz-attempt/contract.js';
import { DatabaseQuizAttemptRepository } from '../repositories/quiz-attempt/database.js';

export function assessmentStorage(database: TenantDatabase): ReadonlyArray<readonly [unknown, unknown]> {
  return [
    [QuizAttemptRepository, new DatabaseQuizAttemptRepository(database)],
    [QuizAnswerRepository, new DatabaseQuizAnswerRepository(database)],
    [QuizAttemptLessonRepository, new DatabaseQuizAttemptLessonRepository(database)],
  ];
}
