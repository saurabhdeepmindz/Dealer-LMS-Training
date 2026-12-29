/**
 * @file    contract.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/session/contract.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-04
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SessionRepository: insert, lockByRefreshHash, markUsed, revokeFamily, listActive. Sessions: token, expiry, rotation, one way to end. In plain words: Helps the platform keep this promise: Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse.
 */

import type { Session } from '../../models/session.model.js';

/**
 * SessionRepository: insert, lockByRefreshHash, markUsed, revokeFamily, listActive. Sessions: token, expiry, rotation, one way to end.
 * In plain words: Helps the platform keep this promise: Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-04
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-04
 * @contract none
 * @ac       AC-US-PLT01-010-03
 * @ac       AC-US-PLT01-010-04
 * @subtask  ST-CUS02-003-BE-05 (listIdleBefore, added by US-CUS02-003 for the idle sweep)
 * @dependencies none (framework only)
 */
export abstract class SessionRepository {
  /** Saves a new session row (one per refresh value). A repeated id is refused with an error. */
  abstract insert(session: Session): Promise<void>;

  /** The session of this id in the tenant; undefined when none. */
  abstract findById(tenantId: string, id: string): Promise<Session | undefined>;

  /** Reads the session that holds this refresh hash and locks the row until the open transaction ends (call inside TransactionHelper.run). */
  abstract lockByRefreshHash(tenantId: string, refreshHash: string): Promise<Session | undefined>;

  /** Marks an ACTIVE session as used; true only when it changed (false: it was not active, so another request already took it). */
  abstract markUsed(tenantId: string, id: string): Promise<boolean>;

  /** Revokes every session of the family that is not already revoked, with the reason; returns how many changed. */
  abstract revokeFamily(tenantId: string, familyId: string, reason: string): Promise<number>;

  /** Removes the sessions of every tenant that ended before the cutoff; returns how many. Runs on the jobs connection. */
  abstract deleteEndedBefore(cutoff: Date): Promise<number>;

  /** The active sessions of the owner in the tenant, oldest first. */
  abstract listActive(tenantId: string, ownerId: string): Promise<Session[]>;

  /** Sets the last seen time of an ACTIVE session. */
  abstract touch(tenantId: string, id: string, lastSeenAt: string): Promise<void>;

  /** Active sessions last seen before `idleCutoff` or past their absolute time at `now`, at most `limit`. */
  abstract listExpired(tenantId: string, idleCutoff: string, now: string, limit: number): Promise<Session[]>;

  /** The active sessions of the tenant last seen strictly before `idleCutoff`, quietest first, at most `limit` (a whole number from 1 up). Never another tenant's rows. */
  abstract listIdleBefore(tenantId: string, idleCutoff: string, limit: number): Promise<Session[]>;
}
