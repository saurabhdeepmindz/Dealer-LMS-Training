/**
 * @file    session-end.service.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/session-end.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-06
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SessionEnd: end. Sessions: token, expiry, rotation, one way to end. In plain words: Call end(target, reason) for sign-out, role removal, account lock, administrator action; never revoke a session another way.
 */

import type { SessionEndTarget, SessionRepository } from '@libs/identity';

export type SessionEndReason =
  | 'sign-out' | 'idle-timeout' | 'absolute-timeout' | 'reuse' | 'account-lock' | 'role-removed' | 'administrator' | 'sign-in-renewed' | 'password-reset';

const REASONS: readonly string[] = [
  'sign-out', 'idle-timeout', 'absolute-timeout', 'reuse', 'account-lock', 'role-removed', 'administrator', 'sign-in-renewed', 'password-reset',
];

export interface SessionEndResult {
  /** How many session rows were revoked. */
  readonly revoked: number;
  /** True when the caller must clear the cookie on the response (use SessionCookieWriter.clear). */
  readonly clearCookie: boolean;
}

/** What the function needs from AuditWriter.record. */
export interface SessionEndAuditSink {
  record(entry: { kind: 'session-end'; actorId: string; tenantId: string; what: string; result: 'applied' }): Promise<unknown>;
}

/** What the function needs from TransactionHelper.run. */
export interface SessionEndTransaction {
  run<T>(work: () => Promise<T>): Promise<T>;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * SessionEnd: end. Sessions: token, expiry, rotation, one way to end.
 * In plain words: Call end(target, reason) for sign-out, role removal, account lock, administrator action; never revoke a session another way.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-06
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-06
 * @contract none
 * @ac       AC-US-PLT01-010-04
 * @owasp A07 AC-SEC-PLT-47
 * @dependencies SessionRepository.revokeFamily, AuditWriter.record, TransactionHelper.run
 */
export class SessionEnd {
  constructor(
    private readonly sessions: Pick<SessionRepository, 'revokeFamily' | 'listActive'>,
    private readonly audit: SessionEndAuditSink,
    private readonly transaction: SessionEndTransaction,
  ) {}

  /**
   * The one way to end a session. Revokes the family (or every active family of an owner), which also takes it off the active list,
   * and writes the audit entry with the reason, all in one transaction. Nothing to end: nothing written.
   */
  async end(target: SessionEndTarget, reason: SessionEndReason, actorId?: string): Promise<SessionEndResult> {
    if (!REASONS.includes(reason)) throw new Error('SessionEnd.end: the reason is not on the list');
    const familyId = 'familyId' in (target ?? {}) ? (target as { familyId: string }).familyId : undefined;
    const ownerId = 'ownerId' in (target ?? {}) ? (target as { ownerId: string }).ownerId : undefined;
    if (!text(target?.tenantId) || (!text(familyId) && !text(ownerId))) throw new Error('SessionEnd.end: the target needs a tenant and a family or an owner');
    const tenantId = target.tenantId;
    return this.transaction.run(async () => {
      const families = text(familyId) ? [familyId] : await this.activeFamilies(tenantId, ownerId as string);
      let revoked = 0;
      for (const family of families) revoked += await this.sessions.revokeFamily(tenantId, family, reason);
      if (revoked === 0) return { revoked: 0, clearCookie: false };
      await this.audit.record({
        kind: 'session-end', actorId: text(actorId) ? actorId : 'system', tenantId,
        what: `${reason}: ${revoked} session(s) of ${text(familyId) ? `family ${familyId}` : `owner ${ownerId}`} ended`, result: 'applied',
      });
      return { revoked, clearCookie: true };
    });
  }

  private async activeFamilies(tenantId: string, ownerId: string): Promise<string[]> {
    return [...new Set((await this.sessions.listActive(tenantId, ownerId)).map((s) => s.family_id))];
  }
}
