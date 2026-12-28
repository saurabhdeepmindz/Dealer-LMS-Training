/**
 * @file    index.ts
 * @module  Assessment
 * @description The door of the lesson-to-revisit repository folder (rule B5): the contract, the database class and the in-memory stand-in.
 * @status  built
 * @since   2026-12-28
 */
export { QuizAttemptLessonRepository } from './contract.js';
export { DatabaseQuizAttemptLessonRepository } from './database.js';
export { InMemoryQuizAttemptLessonRepository } from './in-memory.fakes.js';
