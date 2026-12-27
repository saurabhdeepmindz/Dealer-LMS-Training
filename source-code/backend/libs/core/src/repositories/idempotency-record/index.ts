/**
 * @file    index.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the idempotency record repository folder.
 */
export { IdempotencyRecordRepository } from './contract.js';
export { DatabaseIdempotencyRecordRepository } from './database.js';
export { InMemoryIdempotencyRecordRepository } from './in-memory.fakes.js';
