/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: SessionRepository on the database, through the small SqlRunner door. Every statement names the tenant; values go
 * as bindings only; the read for a refresh locks the row (FOR UPDATE) so two requests with the same value cannot both win.
 */
import type { SqlRunner } from '@libs/database';
import { Session } from '../../models/session.model.js';
import type { SessionRow } from '../../models/session.model.js';
import { SessionRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, owner_id, family_id, refresh_hash, status, issued_at, last_seen_at, absolute_expires_at, ended_reason';
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toSession = (row: Record<string, unknown>): Session =>
  Session.from({ ...row, issued_at: iso(row.issued_at), last_seen_at: iso(row.last_seen_at), absolute_expires_at: iso(row.absolute_expires_at), ended_reason: (row.ended_reason as string | null) ?? null } as unknown as SessionRow);

export class DatabaseSessionRepository extends SessionRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async insert(s: Session): Promise<void> {
    await this.db.query(`INSERT INTO session (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, [
      s.id, s.tenant_id, s.owner_id, s.family_id, s.refresh_hash, s.status, s.issued_at, s.last_seen_at, s.absolute_expires_at, s.ended_reason ?? null,
    ]);
  }

  override async findById(tenantId: string, id: string): Promise<Session | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM session WHERE tenant_id = $1 AND id = $2`, [tenantId, id]);
    return res.rows[0] ? toSession(res.rows[0]) : undefined;
  }

  override async lockByRefreshHash(tenantId: string, refreshHash: string): Promise<Session | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM session WHERE tenant_id = $1 AND refresh_hash = $2 FOR UPDATE`, [tenantId, refreshHash]);
    return res.rows[0] ? toSession(res.rows[0]) : undefined;
  }

  override async markUsed(tenantId: string, id: string): Promise<boolean> {
    const res = await this.db.query("UPDATE session SET status = 'used' WHERE tenant_id = $1 AND id = $2 AND status = 'active'", [tenantId, id]);
    return res.rowCount === 1;
  }

  override async revokeFamily(tenantId: string, familyId: string, reason: string): Promise<number> {
    const res = await this.db.query("UPDATE session SET status = 'revoked', ended_reason = $3 WHERE tenant_id = $1 AND family_id = $2 AND status <> 'revoked'", [tenantId, familyId, reason]);
    return res.rowCount ?? 0;
  }

  override async listActive(tenantId: string, ownerId: string): Promise<Session[]> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM session WHERE tenant_id = $1 AND owner_id = $2 AND status = 'active' ORDER BY issued_at`, [tenantId, ownerId]);
    return res.rows.map(toSession);
  }

  override async touch(tenantId: string, id: string, lastSeenAt: string): Promise<void> {
    await this.db.query("UPDATE session SET last_seen_at = $3 WHERE tenant_id = $1 AND id = $2 AND status = 'active'", [tenantId, id, lastSeenAt]);
  }

  override async listExpired(tenantId: string, idleCutoff: string, now: string, limit: number): Promise<Session[]> {
    const res = await this.db.query<Record<string, unknown>>(
      `SELECT ${COLUMNS} FROM session WHERE tenant_id = $1 AND status = 'active' AND (last_seen_at < $2 OR absolute_expires_at <= $3) ORDER BY issued_at LIMIT $4`,
      [tenantId, idleCutoff, now, limit],
    );
    return res.rows.map(toSession);
  }

  override async listIdleBefore(tenantId: string, idleCutoff: string, limit: number): Promise<Session[]> {
    if (!Number.isInteger(limit) || limit < 1) throw new Error('SessionRepository.listIdleBefore: the limit must be a whole number from 1 up');
    const res = await this.db.query<Record<string, unknown>>(
      `SELECT ${COLUMNS} FROM session WHERE tenant_id = $1 AND status = 'active' AND last_seen_at < $2 ORDER BY last_seen_at LIMIT $3`,
      [tenantId, idleCutoff, limit],
    );
    return res.rows.map(toSession);
  }
}
