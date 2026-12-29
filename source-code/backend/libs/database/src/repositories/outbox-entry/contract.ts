/**
 * @file    contract.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/repositories/outbox-entry/contract.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-006-BE-04
 * @story   US-PLT01-006
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutboxEntryRepository: add, claimBatch, markDone, markFailed. All-or-nothing actions and effects after commit. In plain words: Helps the platform keep this promise: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened ...
 */

import type { OutboxEntry } from '../../models/outbox-entry.model.js';
// @fix DEF-PLT-009
import type { UnitOfWork } from '../../services/transaction-helper.service.js';

/**
 * OutboxEntryRepository: add, claimBatch, markDone, markFailed. All-or-nothing actions and effects after commit.
 * In plain words: Helps the platform keep this promise: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened ...
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-006 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-006-BE-04
 * @story    US-PLT01-006
 * @subtask  ST-PLT01-006-BE-04
 * @contract none
 * @ac       AC-US-PLT01-006-02
 * @dependencies none (framework only)
 */
export abstract class OutboxEntryRepository {
  /** Writes an entry. Give the handle of the open transaction as `within` so the entry commits or rolls back with the action. */
  abstract add(entry: OutboxEntry, within?: UnitOfWork): Promise<void>;

  /** Takes up to `limit` new entries that are due, counts the attempt and leases each for `leaseSeconds` (a second worker does not see it). */
  abstract claimBatch(limit: number, now: Date, leaseSeconds: number): Promise<OutboxEntry[]>;

  /** The effect happened: the entry leaves the queue. */
  abstract markDone(id: string): Promise<void>;

  /** The effect failed: retry at `retryAt`, or give up (status failed) when it is null. `reason` is kept, masked, as the last error. */
  abstract markFailed(id: string, retryAt: Date | null, reason?: string): Promise<void>;
}
