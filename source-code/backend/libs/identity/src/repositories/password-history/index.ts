/**
 * @file    index.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the password history repository folder.
 */
export { PasswordHistoryRepository } from './contract.js';
export type { PasswordHistoryEntry } from './contract.js';
export { DatabasePasswordHistoryRepository } from './database.js';
export { InMemoryPasswordHistoryRepository } from './in-memory.fakes.js';
