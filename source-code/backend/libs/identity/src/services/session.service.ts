/**
 * @file    session.service.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/session.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-02
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SessionService: issue, validate, touch, listActive. Sessions: token, expiry, rotation, one way to end. In plain words: The sign-in operation of an epic calls issue after the proof is accepted.
 */

import { randomUUID } from 'node:crypto';
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import { Session } from '../models/session.model.js';
import type { SessionLimits } from '../models/session.model.js';
import type { SessionRepository } from '../repositories/session/contract.js';

/** What a session end is aimed at: one sign-in (a family) or every session of an owner. */
export type SessionEndTarget = { readonly tenantId: string; readonly familyId: string } | { readonly tenantId: string; readonly ownerId: string };

/** The one shared function that ends sessions (SessionEnd.end in core fits it). */
export interface SessionEnder {
  end(target: SessionEndTarget, reason: string): Promise<unknown>;
}

/** What the service needs from TokenFactory.create. */
export interface RefreshTokenMaker {
  create(byteLength?: number, prefix?: string): Promise<{ value: string; stored: string }>;
}

/** What the service needs from AccessTokenService.issue. */
export interface AccessTokenIssuer {
  issue(input: { userId: string; tenantId: string; unitId?: string; sessionId: string; audience: string }): Promise<string>;
}

export interface SessionIssueInput {
  readonly tenantId: string;
  readonly ownerId: string;
  readonly unitId?: string;
  readonly audience: string;
  /** The sign-in that this one replaces: it is ended, so the old session value stops working. */
  readonly replacesFamilyId?: string;
}

export interface IssuedSession {
  readonly sessionId: string;
  readonly familyId: string;
  /** Shown to the caller once; only its hash is stored. */
  readonly refreshValue: string;
  readonly accessToken: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * SessionService: issue, validate, touch, listActive. Sessions: token, expiry, rotation, one way to end.
 * In plain words: The sign-in operation of an epic calls issue after the proof is accepted.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-02
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-02
 * @contract none
 * @ac       AC-US-PLT01-010-01
 * @ac       AC-US-PLT01-010-02
 * @owasp A07 AC-SEC-PLT-43
 * @dependencies SecurityConfig.session
 */
export class SessionService {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly refreshTokens: RefreshTokenMaker,
    private readonly accessTokens: AccessTokenIssuer,
    private readonly ender: SessionEnder,
    private readonly now: () => number,
    private readonly limits: SessionLimits,
  ) {}

  /** Starts a session after the sign-in proof was accepted: new family, new refresh value, new access token; the replaced sign-in is ended. */
  async issue(input: SessionIssueInput): Promise<IssuedSession> {
    if (!text(input?.tenantId) || !text(input.ownerId) || !text(input.audience)) throw new Error('SessionService.issue: a field is missing');
    if (text(input.replacesFamilyId)) await this.ender.end({ tenantId: input.tenantId, familyId: input.replacesFamilyId }, 'sign-in-renewed');
    // @fix DEF-PLT-010: the value says which tenant holds its session
    const refresh = await this.refreshTokens.create(undefined, input.tenantId);
    const at = new Date(this.now()).toISOString();
    const session = Session.from({
      id: randomUUID(), tenant_id: input.tenantId, owner_id: input.ownerId, family_id: randomUUID(), refresh_hash: refresh.stored, status: 'active',
      issued_at: at, last_seen_at: at, absolute_expires_at: new Date(this.now() + this.limits.absoluteSeconds * 1000).toISOString(), ended_reason: null,
    });
    await this.sessions.insert(session);
    const accessToken = await this.accessTokens.issue({
      userId: input.ownerId, tenantId: input.tenantId, ...(text(input.unitId) ? { unitId: input.unitId } : {}), sessionId: session.id, audience: input.audience,
    });
    return { sessionId: session.id, familyId: session.family_id, refreshValue: refresh.value, accessToken };
  }

  /** The session when it is active and inside both limits (its last seen time is moved); otherwise it is ended if needed and refused. */
  async validate(tenantId: string, sessionId: string): Promise<Session> {
    const session = await this.sessions.findById(tenantId, sessionId);
    if (!session || !session.isActive()) throw new SessionExpiredException();
    const why = session.expiryReason(this.now(), this.limits);
    if (why) {
      await this.ender.end({ tenantId, familyId: session.family_id }, why === 'idle' ? 'idle-timeout' : 'absolute-timeout');
      throw new SessionExpiredException();
    }
    await this.touch(tenantId, sessionId);
    return session;
  }

  /** Sets the last seen time of an active session to now. */
  async touch(tenantId: string, sessionId: string): Promise<void> {
    await this.sessions.touch(tenantId, sessionId, new Date(this.now()).toISOString());
  }

  /** The active sessions of the owner. */
  async listActive(tenantId: string, ownerId: string): Promise<Session[]> {
    return this.sessions.listActive(tenantId, ownerId);
  }
}
