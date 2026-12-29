/**
 * @file    index.ts
 * @module  Database
 *
 * @description
 * Public exports of the database library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */
export {};
export { TenantContext } from './tenant-context.js';
export type { TenantScope } from './tenant-context.js';
export { BaseModel } from './models/base.model.js';
export type { WhereBuilder } from './models/base.model.js';
export { RlsSession } from './services/rls-session.service.js';
export type { ScopeReader, SqlTransaction } from './services/rls-session.service.js';
export { TenantPolicyBuilder } from './utils/tenant-policy.util.js';
export { SearchTerm } from './utils/search-term.util.js';
export type { LikeMode } from './utils/search-term.util.js';
export type { StatementRunner, TenantPolicyOptions } from './utils/tenant-policy.util.js';
export type { SqlResult, SqlRunner } from './sql-runner.js';
export { ActionFailedException } from './errors/action-failed.exception.js';
export { TransactionHelper } from './services/transaction-helper.service.js';
export type { AfterCommitHook, TenantBinder, TransactionRunner, UnitOfWork } from './services/transaction-helper.service.js';
export { OutboxEntry } from './models/outbox-entry.model.js';
export type { OutboxRow, OutboxStatus } from './models/outbox-entry.model.js';
export { OutboxEntryRepository, DatabaseOutboxEntryRepository, InMemoryOutboxEntryRepository } from './repositories/outbox-entry/index.js';
export { OutboxWriter } from './services/outbox-writer.service.js';
export type { TenantSource } from './services/outbox-writer.service.js';
export { createDatabase } from './services/database.factory.js';
export { KnexTransactionRunner } from './services/knex-transaction-runner.service.js';
export { currentTransaction } from './services/transaction-helper.service.js';
export { DATABASE_CONNECTION, DatabaseModule } from './module.js';
export { TenantDatabase, columnsOf } from './services/tenant-database.service.js';
export { PLATFORM_TENANT_ID } from './platform-tenant.js';
