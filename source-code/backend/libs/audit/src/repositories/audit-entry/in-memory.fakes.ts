/**
 * @file    in-memory.fakes.ts
 * @module  Audit
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a test double of AuditEntryRepository that keeps entries in memory (same promises as the database: append only,
 * the chain cannot fork). `rows` is open so a test can tamper with the stored list the way an attacker with database access would.
 */
import type { AuditEntry } from '../../models/audit-entry.model.js';
import { AuditEntryRepository } from './contract.js';
import type { AuditRange } from './contract.js';

export class InMemoryAuditEntryRepository extends AuditEntryRepository {
  rows: AuditEntry[] = [];

  override async append(entry: AuditEntry): Promise<void> {
    if (this.rows.some((r) => r.id === entry.id)) throw new Error('AuditEntry: this id is already saved');
    const tail = [...this.rows].reverse().find((r) => r.tenant_id === entry.tenant_id)?.hash ?? '0'.repeat(64);
    if (entry.prev_hash !== tail) throw new Error('AuditEntry: the previous hash does not continue the chain of the tenant');
    this.rows.push(entry);
  }

  override async last(tenantId: string): Promise<AuditEntry | undefined> {
    return [...this.rows].reverse().find((r) => r.tenant_id === tenantId);
  }

  override async range(tenantId: string, range: AuditRange = {}): Promise<AuditEntry[]> {
    const from = range.from === undefined ? -Infinity : Date.parse(range.from);
    const to = range.to === undefined ? Infinity : Date.parse(range.to);
    const out = this.rows
      .filter((r) => r.tenant_id === tenantId && Date.parse(r.occurred_at) >= from && Date.parse(r.occurred_at) <= to)
      .sort((a, b) => Date.parse(a.occurred_at) - Date.parse(b.occurred_at) || a.id.localeCompare(b.id));
    return range.limit === undefined ? out : out.slice(0, range.limit);
  }
}
