/**
 * @file    index.ts
 * @module  Assessment
 * @description The door of the quiz attempt repository folder (rule B5): the contract, the database class and the in-memory stand-in.
 * @status  built
 * @since   2026-12-28
 */
export { DuplicateAttemptError, QuizAttemptRepository } from './contract.js';
export type { ScoreResult } from './contract.js';
export { DatabaseQuizAttemptRepository } from './database.js';
export { InMemoryQuizAttemptRepository } from './in-memory.fakes.js';
