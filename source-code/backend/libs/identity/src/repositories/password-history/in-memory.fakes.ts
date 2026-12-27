/**
 * @file    in-memory.fakes.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a test double of PasswordHistoryRepository that keeps the hashes in memory (same promises as the database).
 */
import { PasswordHistoryRepository } from './contract.js';
import type { PasswordHistoryEntry } from './contract.js';

export class InMemoryPasswordHistoryRepository extends PasswordHistoryRepository {
  readonly rows = new Map<string, PasswordHistoryEntry>();

  override async recent(tenantId: string, accountId: string, limit: number): Promise<string[]> {
    return [...this.rows.values()]
      .filter((e) => e.tenantId === tenantId && e.accountId === accountId)
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
      .slice(0, Math.max(0, limit))
      .map((e) => e.hash);
  }

  override async add(entry: PasswordHistoryEntry): Promise<void> {
    if (this.rows.has(entry.id)) throw new Error('PasswordHistory: this id is already saved');
    this.rows.set(entry.id, entry);
  }
}
