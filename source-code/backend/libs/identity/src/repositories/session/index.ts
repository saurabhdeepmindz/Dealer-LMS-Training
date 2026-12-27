/**
 * @file    index.ts
 * @module  Identity
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the session repository folder.
 */
export { SessionRepository } from './contract.js';
export { DatabaseSessionRepository } from './database.js';
export { InMemorySessionRepository } from './in-memory.fakes.js';
