/**
 * @file    in-memory.fakes.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-08
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a test double of ResetLinkRepository that keeps the links in memory (same promises as the database).
 */
import { ResetLinkRepository } from './contract.js';
import type { ResetLinkRecord } from './contract.js';

export class InMemoryResetLinkRepository extends ResetLinkRepository {
  readonly rows = new Map<string, ResetLinkRecord>();

  override async save(link: ResetLinkRecord): Promise<void> {
    if (this.rows.has(link.id)) throw new Error('ResetLink: this id is already saved');
    if ([...this.rows.values()].some((r) => r.tokenHash === link.tokenHash)) throw new Error('ResetLink: this value hash is already saved');
    this.rows.set(link.id, link);
  }

  override async findByHash(tenantId: string, tokenHash: string): Promise<ResetLinkRecord | undefined> {
    return [...this.rows.values()].find((r) => r.tenantId === tenantId && r.tokenHash === tokenHash);
  }

  override async markUsed(tenantId: string, id: string, usedAt: string): Promise<boolean> {
    const row = this.rows.get(id);
    if (!row || row.tenantId !== tenantId || row.usedAt !== null) return false;
    this.rows.set(id, { ...row, usedAt });
    return true;
  }
}
