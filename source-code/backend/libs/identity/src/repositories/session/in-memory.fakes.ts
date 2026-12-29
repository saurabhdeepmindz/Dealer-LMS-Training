/**
 * @file    in-memory.fakes.ts
 * @module  Identity
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a test double of SessionRepository that keeps sessions in memory (same promises as the database).
 */
import { Session } from '../../models/session.model.js';
import type { SessionRow } from '../../models/session.model.js';
import { SessionRepository } from './contract.js';

export class InMemorySessionRepository extends SessionRepository {
  readonly rows = new Map<string, Session>();
  readonly endedAt = new Map<string, Date>();

  private put(s: Session, change: Partial<SessionRow>): void {
    this.rows.set(s.id, Session.from({ ...(s as unknown as SessionRow), ...change }));
  }

  override async insert(session: Session): Promise<void> {
    if (this.rows.has(session.id)) throw new Error('Session: this id is already saved');
    this.rows.set(session.id, session);
  }

  override async findById(tenantId: string, id: string): Promise<Session | undefined> {
    const s = this.rows.get(id);
    return s && s.tenant_id === tenantId ? s : undefined;
  }

  override async lockByRefreshHash(tenantId: string, refreshHash: string): Promise<Session | undefined> {
    for (const s of this.rows.values()) if (s.tenant_id === tenantId && s.refresh_hash === refreshHash) return s;
    return undefined;
  }

  override async markUsed(tenantId: string, id: string): Promise<boolean> {
    const s = await this.findById(tenantId, id);
    if (!s || s.status !== 'active') return false;
    this.put(s, { status: 'used' });
    this.endedAt.set(s.id, new Date());
    return true;
  }

  override async revokeFamily(tenantId: string, familyId: string, reason: string): Promise<number> {
    let changed = 0;
    for (const s of [...this.rows.values()]) {
      if (s.tenant_id !== tenantId || s.family_id !== familyId || s.status === 'revoked') continue;
      this.put(s, { status: 'revoked', ended_reason: reason });
      if (!this.endedAt.has(s.id)) this.endedAt.set(s.id, new Date());
      changed += 1;
    }
    return changed;
  }

  override async deleteEndedBefore(cutoff: Date): Promise<number> {
    let removed = 0;
    for (const [id, at] of this.endedAt) {
      if (at >= cutoff) continue;
      this.endedAt.delete(id);
      if (this.rows.delete(id)) removed += 1;
    }
    return removed;
  }

  override async listActive(tenantId: string, ownerId: string): Promise<Session[]> {
    return [...this.rows.values()].filter((s) => s.tenant_id === tenantId && s.owner_id === ownerId && s.status === 'active').sort((a, b) => a.issued_at.localeCompare(b.issued_at));
  }

  override async touch(tenantId: string, id: string, lastSeenAt: string): Promise<void> {
    const s = await this.findById(tenantId, id);
    if (s && s.status === 'active') this.put(s, { last_seen_at: lastSeenAt });
  }

  override async listExpired(tenantId: string, idleCutoff: string, now: string, limit: number): Promise<Session[]> {
    return [...this.rows.values()]
      .filter((s) => s.tenant_id === tenantId && s.status === 'active' && (Date.parse(s.last_seen_at) < Date.parse(idleCutoff) || Date.parse(s.absolute_expires_at) <= Date.parse(now)))
      .sort((a, b) => a.issued_at.localeCompare(b.issued_at))
      .slice(0, limit);
  }

  override async listIdleBefore(tenantId: string, idleCutoff: string, limit: number): Promise<Session[]> {
    if (!Number.isInteger(limit) || limit < 1) throw new Error('SessionRepository.listIdleBefore: the limit must be a whole number from 1 up');
    return [...this.rows.values()]
      .filter((s) => s.tenant_id === tenantId && s.status === 'active' && Date.parse(s.last_seen_at) < Date.parse(idleCutoff))
      .sort((a, b) => a.last_seen_at.localeCompare(b.last_seen_at))
      .slice(0, limit);
  }
}
