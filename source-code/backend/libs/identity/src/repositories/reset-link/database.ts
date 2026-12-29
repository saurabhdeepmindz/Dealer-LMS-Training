/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-08
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: ResetLinkRepository on the database, as ObjectionJS queries on Knex. Only the hash of the link value is stored.
 * "Used" is set in one statement that only works while the link is still unused, so two requests with one link cannot both win.
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import type { TenantDatabase } from '@libs/database';
import { ResetLink } from '../../models/reset-link.model.js';
import { ResetLinkRepository } from './contract.js';
import type { ResetLinkRecord } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'account_id', 'token_hash', 'expires_at', 'used_at', 'created_at'];
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toRecord = (r: ResetLink): ResetLinkRecord => ({
  id: r.id, tenantId: r.tenant_id as string, accountId: r.account_id, tokenHash: r.token_hash,
  expiresAt: iso(r.expires_at), usedAt: r.used_at === null || r.used_at === undefined ? null : iso(r.used_at), createdAt: iso(r.created_at),
});

export class DatabaseResetLinkRepository extends ResetLinkRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async save(l: ResetLinkRecord): Promise<void> {
    await this.db.run(async (trx) => {
      await ResetLink.query(trx).insert({ id: l.id, tenant_id: l.tenantId, account_id: l.accountId, token_hash: l.tokenHash, expires_at: l.expiresAt, used_at: l.usedAt, created_at: l.createdAt } as never);
    });
  }

  override async findByHash(tenantId: string, tokenHash: string): Promise<ResetLinkRecord | undefined> {
    return this.db.run(async (trx) => {
      const row = await ResetLink.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('token_hash', tokenHash).first();
      return row ? toRecord(row) : undefined;
    });
  }

  override async markUsed(tenantId: string, id: string, usedAt: string): Promise<boolean> {
    return this.db.run(async (trx) => (await ResetLink.query(trx).patch({ used_at: usedAt } as never).where('tenant_id', tenantId).where('id', id).whereNull('used_at')) === 1);
  }
}
