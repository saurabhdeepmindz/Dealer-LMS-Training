/**
 * @file    index.ts
 * @module  Audit
 *
 * @description
 * Public exports of the audit library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */
export {};
export { AuditWriteFailedException } from './errors/audit-write-failed.exception.js';
export { AuditEntry } from './models/audit-entry.model.js';
export type { AuditEntryRow, AuditKind, AuditResult } from './models/audit-entry.model.js';
export { AuditChainHasher, GENESIS_HASH } from './services/audit-chain-hasher.service.js';
export type { ChainFields, ChainKeyProvider } from './services/audit-chain-hasher.service.js';
export { AuditEntryRepository, DatabaseAuditEntryRepository, InMemoryAuditEntryRepository } from './repositories/audit-entry/index.js';
export type { AuditRange } from './repositories/audit-entry/index.js';
export { AuditContextBuilder } from './services/audit-context-builder.service.js';
export type { AuditContext, RequestCaller } from './services/audit-context-builder.service.js';
export { AuditWriter } from './services/audit-writer.service.js';
export type { AuditEvent, TextMasker } from './services/audit-writer.service.js';
export { Audited, AuditInterceptor } from './interceptors/audit.interceptor.js';
export type { AuditRecorder, AuditTransaction } from './interceptors/audit.interceptor.js';
export { AuditChainVerifier } from './services/audit-chain-verifier.service.js';
export type { ChainReport } from './services/audit-chain-verifier.service.js';
