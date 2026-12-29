/**
 * @file    refresh-rotation.service.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/refresh-rotation.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-03
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RefreshRotation: rotate. Sessions: token, expiry, rotation, one way to end. In plain words: The refresh operation calls rotate and returns the new pair.
 */

import { randomUUID } from 'node:crypto';
import { RefreshReuseException } from '../errors/refresh-reuse.exception.js';
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import { Session } from '../models/session.model.js';
import type { SessionLimits } from '../models/session.model.js';
import type { SessionRepository } from '../repositories/session/contract.js';
import type { AccessTokenIssuer, IssuedSession, RefreshTokenMaker, SessionEnder } from './session.service.js';

/** What the rotation needs from TokenFactory: make a value and hash a presented one. */
export interface RefreshTokenHasher extends RefreshTokenMaker {
  hashForStore(value: string): Promise<string>;
}

/** What the rotation needs from TransactionHelper.run (a run inside a run joins the open transaction). */
export interface RotationTransaction {
  run<T>(work: () => Promise<T>): Promise<T>;
}

type Outcome = { kind: 'issued'; issued: IssuedSession } | { kind: 'reuse' } | { kind: 'expired' };

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * RefreshRotation: rotate. Sessions: token, expiry, rotation, one way to end.
 * In plain words: The refresh operation calls rotate and returns the new pair.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-03
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-03
 * @contract none
 * @ac       AC-US-PLT01-010-03
 * @owasp A07 AC-SEC-PLT-46
 * @dependencies SessionRepository.lockByRefreshHash, TokenFactory.create, AccessTokenService.issue, SessionEnd.end
 */
export class RefreshRotation {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly tokens: RefreshTokenHasher,
    private readonly accessTokens: AccessTokenIssuer,
    private readonly ender: SessionEnder,
    private readonly transaction: RotationTransaction,
    private readonly now: () => number,
    private readonly limits: SessionLimits,
  ) {}

  /**
   * Takes a refresh value once: marks it used and issues the next pair. A value used again ends the whole sign-in (reason reuse)
   * and is refused. The ending is committed first; the refusal is thrown after the transaction, so the ending is not rolled back.
   */
  async rotate(tenantId: string, refreshValue: string, audience: string): Promise<IssuedSession> {
    if (!text(tenantId) || !text(refreshValue) || !text(audience)) throw new Error('RefreshRotation.rotate: a field is missing');
    const hash = await this.tokens.hashForStore(refreshValue);
    const outcome = await this.transaction.run<Outcome>(async () => {
      const row = await this.sessions.lockByRefreshHash(tenantId, hash);
      if (!row || row.status === 'revoked') return { kind: 'expired' };
      if (row.status === 'used') return this.reuse(row);
      const why = row.expiryReason(this.now(), this.limits);
      if (why) {
        await this.ender.end({ tenantId, familyId: row.family_id }, why === 'idle' ? 'idle-timeout' : 'absolute-timeout');
        return { kind: 'expired' };
      }
      if (!(await this.sessions.markUsed(tenantId, row.id))) return this.reuse(row);
      return { kind: 'issued', issued: await this.next(row, audience) };
    });
    if (outcome.kind === 'issued') return outcome.issued;
    throw outcome.kind === 'reuse' ? new RefreshReuseException() : new SessionExpiredException();
  }

  private async reuse(row: Session): Promise<Outcome> {
    await this.ender.end({ tenantId: row.tenant_id as string, familyId: row.family_id }, 'reuse');
    return { kind: 'reuse' };
  }

  private async next(row: Session, audience: string): Promise<IssuedSession> {
    // @fix DEF-PLT-010
    const refresh = await this.tokens.create(undefined, row.tenant_id as string);
    const at = new Date(this.now()).toISOString();
    const session = Session.from({
      id: randomUUID(), tenant_id: row.tenant_id as string, owner_id: row.owner_id, family_id: row.family_id, refresh_hash: refresh.stored, status: 'active',
      issued_at: at, last_seen_at: at, absolute_expires_at: row.absolute_expires_at, ended_reason: null,
    });
    await this.sessions.insert(session);
    const accessToken = await this.accessTokens.issue({ userId: row.owner_id, tenantId: row.tenant_id as string, sessionId: session.id, audience });
    return { sessionId: session.id, familyId: session.family_id, refreshValue: refresh.value, accessToken };
  }
}
