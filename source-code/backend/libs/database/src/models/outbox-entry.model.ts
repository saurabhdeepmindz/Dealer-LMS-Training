/**
 * @file    outbox-entry.model.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/models/outbox-entry.model.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-006-BE-03
 * @story   US-PLT01-006
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutboxEntry: (model). All-or-nothing actions and effects after commit. In plain words: Helps the platform keep this promise: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened ...
 */

import { BaseModel } from './base.model.js';

export type OutboxStatus = 'new' | 'done' | 'failed';

/** The columns of one row, as the table holds them. */
export interface OutboxRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly effect: string;
  readonly payload: Record<string, unknown>;
  readonly status: OutboxStatus;
  readonly attempts: number;
  readonly next_attempt_at: string;
  readonly created_at: string;
}

const STATUSES: readonly OutboxStatus[] = ['new', 'done', 'failed'];
const EFFECT = /^[a-z][a-z0-9_.-]{0,63}$/;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const isTime = (v: unknown): boolean => typeof v === 'string' && !Number.isNaN(Date.parse(v));

/**
 * OutboxEntry: (model). All-or-nothing actions and effects after commit.
 * In plain words: Helps the platform keep this promise: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened ...
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-006 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-006-BE-03
 * @story    US-PLT01-006
 * @subtask  ST-PLT01-006-BE-03
 * @contract none
 * @ac       AC-US-PLT01-006-02
 * @dependencies none (framework only)
 */
export class OutboxEntry extends BaseModel {
  static readonly tableName = 'outbox_entry';
  static readonly statuses: readonly OutboxStatus[] = STATUSES;

  id!: string;
  effect!: string;
  payload!: Record<string, unknown>;
  status!: OutboxStatus;
  attempts!: number;
  next_attempt_at!: string;
  created_at!: string;

  /** Makes an entry from a row; refuses a row with a bad field. The payload is copied. */
  static from(row: OutboxRow): OutboxEntry {
    const bad =
      !text(row?.id) || !text(row.tenant_id) || !EFFECT.test(String(row.effect)) || !STATUSES.includes(row.status) ||
      !Number.isInteger(row.attempts) || row.attempts < 0 || !isTime(row.next_attempt_at) || !isTime(row.created_at) ||
      typeof row.payload !== 'object' || row.payload === null || Array.isArray(row.payload);
    if (bad) throw new Error('Outbox entry: a field is missing or invalid');
    return Object.assign(new OutboxEntry(), row, { payload: structuredClone(row.payload) });
  }
}
