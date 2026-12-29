/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: SessionRepository on the database, as ObjectionJS queries on Knex. Every statement names the tenant; values go
 * as bindings only; the read for a refresh locks the row (FOR UPDATE) so two requests with the same value cannot both win.
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 * @fix     DEF-PLT-013 (2026-12-30): an ending sets ended_at; old ended sessions are removed on the jobs connection.
 */
import type { Knex } from 'knex';
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { Session } from '../../models/session.model.js';
import type { SessionRow } from '../../models/session.model.js';
import { SessionRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'owner_id', 'family_id', 'refresh_hash', 'status', 'issued_at', 'last_seen_at', 'absolute_expires_at', 'ended_reason'];
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toSession = (row: object): Session => {
  const r = columnsOf(row);
  return Session.from({ ...r, issued_at: iso(r.issued_at), last_seen_at: iso(r.last_seen_at), absolute_expires_at: iso(r.absolute_expires_at), ended_reason: (r.ended_reason as string | null) ?? null } as unknown as SessionRow);
};

export class DatabaseSessionRepository extends SessionRepository {
  constructor(private readonly db: TenantDatabase, private readonly jobs?: Knex) {
    super();
  }

  override async insert(s: Session): Promise<void> {
    const row = Object.fromEntries(COLUMNS.map((c) => [c, (s as unknown as Record<string, unknown>)[c] ?? null]));
    await this.db.run(async (trx) => {
      await Session.query(trx).insert(row as never);
    });
  }

  override async findById(tenantId: string, id: string): Promise<Session | undefined> {
    return this.db.run(async (trx) => {
      const row = await Session.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('id', id).first();
      return row ? toSession(row) : undefined;
    });
  }

  override async lockByRefreshHash(tenantId: string, refreshHash: string): Promise<Session | undefined> {
    return this.db.run(async (trx) => {
      const row = await Session.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('refresh_hash', refreshHash).forUpdate().first();
      return row ? toSession(row) : undefined;
    });
  }

  override async deleteEndedBefore(cutoff: Date): Promise<number> {
    if (!this.jobs) throw new Error('Session: removing ended sessions needs the jobs connection');
    return Session.query(this.jobs).delete().where('ended_at', '<', cutoff.toISOString());
  }

  override async markUsed(tenantId: string, id: string): Promise<boolean> {
    return this.db.run(async (trx) => (await Session.query(trx).patch({ status: 'used', ended_at: trx.fn.now() } as never).where('tenant_id', tenantId).where('id', id).where('status', 'active')) === 1);
  }

  override async revokeFamily(tenantId: string, familyId: string, reason: string): Promise<number> {
    return this.db.run(async (trx) => Session.query(trx).patch({ status: 'revoked', ended_reason: reason, ended_at: trx.raw('coalesce(ended_at, now())') } as never).where('tenant_id', tenantId).where('family_id', familyId).whereNot('status', 'revoked'));
  }

  override async listActive(tenantId: string, ownerId: string): Promise<Session[]> {
    return this.db.run(async (trx) => (await Session.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('owner_id', ownerId).where('status', 'active').orderBy('issued_at')).map(toSession));
  }

  override async touch(tenantId: string, id: string, lastSeenAt: string): Promise<void> {
    await this.db.run(async (trx) => {
      await Session.query(trx).patch({ last_seen_at: lastSeenAt }).where('tenant_id', tenantId).where('id', id).where('status', 'active');
    });
  }

  override async listExpired(tenantId: string, idleCutoff: string, now: string, limit: number): Promise<Session[]> {
    return this.db.run(async (trx) => {
      const rows = await Session.query(trx)
        .select(COLUMNS)
        .where('tenant_id', tenantId)
        .where('status', 'active')
        .where((q) => {
          void q.where('last_seen_at', '<', idleCutoff).orWhere('absolute_expires_at', '<=', now);
        })
        .orderBy('issued_at')
        .limit(limit);
      return rows.map(toSession);
    });
  }

  override async listIdleBefore(tenantId: string, idleCutoff: string, limit: number): Promise<Session[]> {
    if (!Number.isInteger(limit) || limit < 1) throw new Error('SessionRepository.listIdleBefore: the limit must be a whole number from 1 up');
    return this.db.run(async (trx) =>
      (await Session.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('status', 'active').where('last_seen_at', '<', idleCutoff).orderBy('last_seen_at').limit(limit)).map(toSession),
    );
  }
}
