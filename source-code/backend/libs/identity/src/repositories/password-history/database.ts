/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: PasswordHistoryRepository on the database, as ObjectionJS queries on Knex. Every statement names the tenant; the
 * hash goes as a binding only.
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import type { TenantDatabase } from '@libs/database';
import { PasswordHistory } from '../../models/password-history.model.js';
import { PasswordHistoryRepository } from './contract.js';
import type { PasswordHistoryEntry } from './contract.js';

export class DatabasePasswordHistoryRepository extends PasswordHistoryRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async recent(tenantId: string, accountId: string, limit: number): Promise<string[]> {
    const n = Math.max(0, Math.floor(limit));
    return this.db.run(async (trx) =>
      (await PasswordHistory.query(trx).select('password_hash').where('tenant_id', tenantId).where('account_id', accountId).orderBy('created_at', 'desc').limit(n)).map((r) => r.password_hash),
    );
  }

  override async add(e: PasswordHistoryEntry): Promise<void> {
    await this.db.run(async (trx) => {
      await PasswordHistory.query(trx).insert({ id: e.id, tenant_id: e.tenantId, account_id: e.accountId, password_hash: e.hash, created_at: e.createdAt } as never);
    });
  }
}
