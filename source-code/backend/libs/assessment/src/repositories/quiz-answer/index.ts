/**
 * @file    index.ts
 * @module  Assessment
 * @description The door of the quiz answer repository folder (rule B5): the contract, the database class and the in-memory stand-in.
 * @status  built
 * @since   2026-12-28
 */
export { QuizAnswerRepository } from './contract.js';
export { DatabaseQuizAnswerRepository } from './database.js';
export { InMemoryQuizAnswerRepository } from './in-memory.fakes.js';
