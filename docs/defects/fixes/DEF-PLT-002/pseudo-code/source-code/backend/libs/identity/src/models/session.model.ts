// @fix DEF-PLT-002 (proposal C) · pseudo-code
// source-code/backend/libs/identity/src/models/session.model.ts
//
// Type-only change so that the model fits the ObjectionJS base class; behaviour unchanged.

// ---- marked code, as tried in a throwaway worktree (not on main) ----
// @fix DEF-PLT-002
/**
 * @file    session.model.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/models/session.model.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-05
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * Session: (model). Sessions: token, expiry, rotation, one way to end. In plain words: Helps the platform keep this promise: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated.
 */

import { BaseModel } from '@libs/database';

export type SessionStatus = 'active' | 'used' | 'revoked';

/** The columns of one row, as the table holds them. */
export interface SessionRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly owner_id: string;
  readonly family_id: string;
  readonly refresh_hash: string;
  readonly status: SessionStatus;
  readonly issued_at: string;
  readonly last_seen_at: string;
  readonly absolute_expires_at: string;
  readonly ended_reason: string | null;
}

/** The two limits, in seconds, read by the caller from SecurityConfig.session(). */
export interface SessionLimits {
  readonly idleSeconds: number;
  readonly absoluteSeconds: number;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const STATUSES: readonly string[] = ['active', 'used', 'revoked'];
const HASH = /^[0-9a-f]{64}$/;
const validDate = (v: unknown): boolean => typeof v === 'string' && !Number.isNaN(Date.parse(v));

/**
 * Session: (model). Sessions: token, expiry, rotation, one way to end.
 * In plain words: Helps the platform keep this promise: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-05
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-05
 * @contract none
 * @ac       AC-US-PLT01-010-01
 * @dependencies none (framework only)
 */
export class Session extends BaseModel {
  static readonly tableName = 'session';

  id!: string;
  owner_id!: string;
  family_id!: string;
  refresh_hash!: string;
  status!: SessionStatus;
  issued_at!: string;
  last_seen_at!: string;
  absolute_expires_at!: string;
  ended_reason!: string | null;

  /** Makes a session from a row; refuses a bad field, a refresh value that is not a hash, or an ended session without a reason. */
  static from(row: SessionRow): Session {
    if (!text(row?.id) || !text(row.tenant_id) || !text(row.owner_id) || !text(row.family_id)) throw new Error('Session: a field is missing or invalid');
    if (!STATUSES.includes(row.status)) throw new Error('Session: the status is not known');
    if (typeof row.refresh_hash !== 'string' || !HASH.test(row.refresh_hash)) throw new Error('Session: the refresh value is not stored as a hash');
    if (!validDate(row.issued_at) || !validDate(row.last_seen_at) || !validDate(row.absolute_expires_at)) throw new Error('Session: a date is not valid');
    if (row.status === 'revoked' && !text(row.ended_reason)) throw new Error('Session: an ended session needs a reason');
    return Object.assign(new Session(), row, { ended_reason: row.ended_reason ?? null });
  }

  /** True while the session can still be used (a used or revoked one cannot). */
  isActive(): boolean {
    return this.status === 'active';
  }

  /** 'absolute' when the longest time has been reached, 'idle' when unused for longer than the idle limit, else undefined. Times are UTC instants. */
  expiryReason(nowMs: number, limits: SessionLimits): 'idle' | 'absolute' | undefined {
    if (nowMs >= Date.parse(this.absolute_expires_at)) return 'absolute';
    if (nowMs - Date.parse(this.last_seen_at) > limits.idleSeconds * 1000) return 'idle';
    return undefined;
  }

  /** The session without its refresh hash: for a list of sessions or a log. */
  toSafeView(): Omit<SessionRow, 'refresh_hash'> {
    const { refresh_hash: _hash, ...rest } = this as unknown as SessionRow;
    return rest;
  }

  /** A session never writes its refresh hash into JSON. */
  override toJSON(): any {
    return this.toSafeView();
  }
}
