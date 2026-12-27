/**
 * @file    index.ts
 * @module  Database
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the outbox entry repository folder.
 */
export { OutboxEntryRepository } from './contract.js';
export { DatabaseOutboxEntryRepository } from './database.js';
export { InMemoryOutboxEntryRepository } from './in-memory.fakes.js';
