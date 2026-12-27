/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: PasswordHistoryRepository on the database, through the small SqlRunner door. Every statement names the tenant; the
 * hash goes as a binding only.
 */
import type { SqlRunner } from '@libs/database';
import { PasswordHistoryRepository } from './contract.js';
import type { PasswordHistoryEntry } from './contract.js';

export class DatabasePasswordHistoryRepository extends PasswordHistoryRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async recent(tenantId: string, accountId: string, limit: number): Promise<string[]> {
    const n = Math.max(0, Math.floor(limit));
    const res = await this.db.query<{ password_hash: string }>(
      'SELECT password_hash FROM password_history WHERE tenant_id = $1 AND account_id = $2 ORDER BY created_at DESC LIMIT $3',
      [tenantId, accountId, n],
    );
    return res.rows.map((r) => r.password_hash);
  }

  override async add(e: PasswordHistoryEntry): Promise<void> {
    await this.db.query('INSERT INTO password_history (id, tenant_id, account_id, password_hash, created_at) VALUES ($1, $2, $3, $4, $5)', [
      e.id, e.tenantId, e.accountId, e.hash, e.createdAt,
    ]);
  }
}
