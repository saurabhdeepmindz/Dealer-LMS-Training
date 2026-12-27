/**
 * @file    index.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the second step secret repository folder.
 */
export { SecondStepSecretRepository } from './contract.js';
export type { SecondStepSecret } from './contract.js';
export { DatabaseSecondStepSecretRepository } from './database.js';
export { InMemorySecondStepSecretRepository } from './in-memory.fakes.js';
