/**
 * @file    index.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-08
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the reset link repository folder.
 */
export { ResetLinkRepository } from './contract.js';
export type { ResetLinkRecord } from './contract.js';
export { DatabaseResetLinkRepository } from './database.js';
export { InMemoryResetLinkRepository } from './in-memory.fakes.js';
