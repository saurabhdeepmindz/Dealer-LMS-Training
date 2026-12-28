// @fix DEF-PLT-002 (proposal C) · pseudo-code
// source-code/backend/libs/identity/src/repositories/session/database.ts
//
// constructor(db: Knex)
// query() = Session.query(currentTransaction() OR db)   -- no tenant bound: the row-level policy shows nothing
// each method: the same tenant condition and the same result as today, built with the query builder;
// lockByRefreshHash uses forUpdate(); markUsed and revokeFamily return the number of rows changed.
// This file is the pattern for the other 22.

// ---- marked code, as tried in a throwaway worktree (not on main) ----
// @fix DEF-PLT-002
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
import type { Knex } from 'knex';
import { currentTransaction } from '@libs/database';
import { Session } from '../../models/session.model.js';
import type { SessionRow } from '../../models/session.model.js';
import { SessionRepository } from './contract.js';

const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toSession = (row: Session): Session =>
  Session.from({ ...row, issued_at: iso(row.issued_at), last_seen_at: iso(row.last_seen_at), absolute_expires_at: iso(row.absolute_expires_at), ended_reason: row.ended_reason ?? null } as unknown as SessionRow);

export class DatabaseSessionRepository extends SessionRepository {
  constructor(private readonly db: Knex) {
    super();
  }

  /** Joins the open transaction, where the tenant is bound; with no tenant bound the row-level policy shows nothing. */
  private query() {
    return Session.query(currentTransaction() ? (currentTransaction() as unknown as Knex.Transaction) : this.db);
  }

  override async insert(s: Session): Promise<void> {
    await this.query().insert(s);
  }

  override async findById(tenantId: string, id: string): Promise<Session | undefined> {
    const row = await this.query().findOne({ tenant_id: tenantId, id });
    return row ? toSession(row) : undefined;
  }

  override async lockByRefreshHash(tenantId: string, refreshHash: string): Promise<Session | undefined> {
    const row = await this.query().findOne({ tenant_id: tenantId, refresh_hash: refreshHash }).forUpdate();
    return row ? toSession(row) : undefined;
  }

  override async markUsed(tenantId: string, id: string): Promise<boolean> {
    return (await this.query().patch({ status: 'used' }).where({ tenant_id: tenantId, id, status: 'active' })) === 1;
  }

  override async revokeFamily(tenantId: string, familyId: string, reason: string): Promise<number> {
    return this.query().patch({ status: 'revoked', ended_reason: reason }).where({ tenant_id: tenantId, family_id: familyId }).whereNot('status', 'revoked');
  }

  override async listActive(tenantId: string, ownerId: string): Promise<Session[]> {
    return (await this.query().where({ tenant_id: tenantId, owner_id: ownerId, status: 'active' }).orderBy('issued_at')).map(toSession);
  }

  override async touch(tenantId: string, id: string, lastSeenAt: string): Promise<void> {
    await this.query().patch({ last_seen_at: lastSeenAt }).where({ tenant_id: tenantId, id, status: 'active' });
  }

  override async listExpired(tenantId: string, idleCutoff: string, now: string, limit: number): Promise<Session[]> {
    const rows = await this.query()
      .where({ tenant_id: tenantId, status: 'active' })
      .where((q) => q.where('last_seen_at', '<', idleCutoff).orWhere('absolute_expires_at', '<=', now))
      .orderBy('issued_at')
      .limit(limit);
    return rows.map(toSession);
  }

  override async listIdleBefore(tenantId: string, idleCutoff: string, limit: number): Promise<Session[]> {
    if (!Number.isInteger(limit) || limit < 1) throw new Error('SessionRepository.listIdleBefore: the limit must be a whole number from 1 up');
    const rows = await this.query().where({ tenant_id: tenantId, status: 'active' }).where('last_seen_at', '<', idleCutoff).orderBy('last_seen_at').limit(limit);
    return rows.map(toSession);
  }
}
