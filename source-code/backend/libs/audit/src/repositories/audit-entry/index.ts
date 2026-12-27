/**
 * @file    index.ts
 * @module  Audit
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the audit entry repository folder.
 */
export { AuditEntryRepository } from './contract.js';
export type { AuditRange } from './contract.js';
export { DatabaseAuditEntryRepository } from './database.js';
export { InMemoryAuditEntryRepository } from './in-memory.fakes.js';
