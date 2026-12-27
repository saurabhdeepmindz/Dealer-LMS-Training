/**
 * @file    contract.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/repositories/idempotency-record/contract.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-005-BE-04
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * IdempotencyRecordRepository: find, save, purgeOlderThan. Status steps, repeated actions and threat notes. In plain words: Helps the platform keep this promise: Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect.
 */

import type { IdempotencyRecord } from '../../models/idempotency-record.model.js';

/**
 * IdempotencyRecordRepository: find, save, purgeOlderThan. Status steps, repeated actions and threat notes.
 * In plain words: Helps the platform keep this promise: Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-005-BE-04
 * @story    US-PLT01-005
 * @subtask  ST-PLT01-005-BE-04
 * @contract none
 * @ac       AC-US-PLT01-005-02
 * @dependencies none (framework only)
 */
export abstract class IdempotencyRecordRepository {
  /** The stored first result for this tenant, caller, route and key; undefined when none. */
  abstract find(tenantId: string, callerId: string, route: string, key: string): Promise<IdempotencyRecord | undefined>;

  /** Saves the record only if no record with the same tenant, caller, route and key exists. False means one already exists (a repeat). */
  abstract save(record: IdempotencyRecord): Promise<boolean>;

  /** Deletes the records created before the cutoff; returns how many were removed. */
  abstract purgeOlderThan(cutoff: Date): Promise<number>;
}
