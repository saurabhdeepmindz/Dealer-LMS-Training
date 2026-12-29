/**
 * @file    index.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-13
 * @status  built
 * @since   2026-12-30
 * @fix     DEF-PLT-013
 *
 * In plain words: the public door of the clean-up repository folder.
 */
export { RegistrationCleanupRepository } from './contract.js';
export type { CleanupCounts } from './contract.js';
export { DatabaseRegistrationCleanupRepository } from './database.js';
export { InMemoryRegistrationCleanupRepository } from './in-memory.fakes.js';
