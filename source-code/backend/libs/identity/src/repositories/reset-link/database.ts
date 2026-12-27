/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-08
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: ResetLinkRepository on the database, through the small SqlRunner door. Only the hash of the link value is stored.
 * "Used" is set in one statement that only works while the link is still unused, so two requests with one link cannot both win.
 */
import type { SqlRunner } from '@libs/database';
import { ResetLinkRepository } from './contract.js';
import type { ResetLinkRecord } from './contract.js';

const COLUMNS = 'id, tenant_id, account_id, token_hash, expires_at, used_at, created_at';
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toRecord = (r: Record<string, unknown>): ResetLinkRecord => ({
  id: r.id as string, tenantId: r.tenant_id as string, accountId: r.account_id as string, tokenHash: r.token_hash as string,
  expiresAt: iso(r.expires_at), usedAt: r.used_at === null || r.used_at === undefined ? null : iso(r.used_at), createdAt: iso(r.created_at),
});

export class DatabaseResetLinkRepository extends ResetLinkRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async save(l: ResetLinkRecord): Promise<void> {
    await this.db.query(`INSERT INTO reset_link (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [l.id, l.tenantId, l.accountId, l.tokenHash, l.expiresAt, l.usedAt, l.createdAt]);
  }

  override async findByHash(tenantId: string, tokenHash: string): Promise<ResetLinkRecord | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM reset_link WHERE tenant_id = $1 AND token_hash = $2`, [tenantId, tokenHash]);
    return res.rows[0] ? toRecord(res.rows[0]) : undefined;
  }

  override async markUsed(tenantId: string, id: string, usedAt: string): Promise<boolean> {
    const res = await this.db.query('UPDATE reset_link SET used_at = $3 WHERE tenant_id = $1 AND id = $2 AND used_at IS NULL', [tenantId, id, usedAt]);
    return (res.rowCount ?? 0) === 1;
  }
}
