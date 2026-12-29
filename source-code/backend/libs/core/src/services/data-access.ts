/**
 * @file    data-access.ts
 * @module  Core
 * @fix     DEF-PLT-001
 *
 * In plain words: the pieces every application that writes data needs, made one way: the tenant context, the tenant-bound
 * database, the transaction and the audit writer. The writer is given the transaction, so the read of the last entry and
 * the append are one (DEF-PLT-005).
 */
import { randomUUID } from 'node:crypto';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, DatabaseAuditEntryRepository } from '@libs/audit';
import { LogMasker } from '@libs/common';
import { KnexTransactionRunner, RlsSession, TenantContext, TenantDatabase, TransactionHelper } from '@libs/database';
import type { KeyServicePort } from '@libs/infrastructure';
import type { AppResources } from './app-host.js';

export function openData(resources: Pick<AppResources, 'database'>, keys: Pick<KeyServicePort, 'getKey'>) {
  const context = new TenantContext();
  const rls = new RlsSession(context);
  const tenants = new TenantDatabase(resources.database, rls);
  const tx = new TransactionHelper(new KnexTransactionRunner(resources.database), rls);
  const auditEntries = new DatabaseAuditEntryRepository(tenants);
  const auditHasher = new AuditChainHasher(keys);
  const audit = new AuditWriter(new AuditContextBuilder(), auditHasher, auditEntries, new LogMasker(), () => Date.now(), randomUUID, tx);
  return { context, tenants, tx, audit, auditEntries, auditHasher };
}
