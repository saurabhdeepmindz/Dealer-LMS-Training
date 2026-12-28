// @fix DEF-PLT-002 (proposal C) · pseudo-code
// source-code/backend/libs/audit/src/models/audit-entry.model.ts
//
// Type-only change so that the model fits the ObjectionJS base class; behaviour unchanged.

// ---- marked code, as tried in a throwaway worktree (not on main) ----
// @fix DEF-PLT-002
/**
 * @file    audit-entry.model.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/models/audit-entry.model.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-06
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AuditEntry: (model). Audit: tamper-evident entries. In plain words: Helps the platform keep this promise: Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written.
 */

import { BaseModel } from '@libs/database';

export type AuditKind = 'action' | 'refusal' | 'sign-in' | 'session-end' | 'privilege';
export type AuditResult = 'applied' | 'refused' | 'success' | 'failure';

/** The columns of one row, as the table holds them. */
export interface AuditEntryRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly unit_id: string | null;
  readonly kind: AuditKind;
  readonly actor_id: string;
  readonly what: string;
  readonly result: AuditResult;
  readonly occurred_at: string;
  readonly prev_hash: string;
  readonly hash: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const KINDS: readonly string[] = ['action', 'refusal', 'sign-in', 'session-end', 'privilege'];
const RESULTS: readonly string[] = ['applied', 'refused', 'success', 'failure'];
const HASH = /^[0-9a-f]{64}$/;

/**
 * AuditEntry: (model). Audit: tamper-evident entries.
 * In plain words: Helps the platform keep this promise: Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-06
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-06
 * @contract none
 * @ac       AC-US-PLT01-012-02
 * @dependencies none (framework only)
 */
export class AuditEntry extends BaseModel {
  static readonly tableName = 'audit_entry';

  id!: string;
  kind!: AuditKind;
  actor_id!: string;
  what!: string;
  result!: AuditResult;
  occurred_at!: string;
  prev_hash!: string;
  hash!: string;

  /** Makes an entry from a row; refuses a missing who, what or tenant, an unknown kind or result, a bad date or a bad hash. The entry is frozen. */
  static from(row: AuditEntryRow): AuditEntry {
    if (!text(row?.id) || !text(row.tenant_id) || !text(row.actor_id) || !text(row.what)) throw new Error('AuditEntry: a field is missing or invalid');
    if (!KINDS.includes(row.kind)) throw new Error('AuditEntry: the kind is not known');
    if (!RESULTS.includes(row.result)) throw new Error('AuditEntry: the result is not known');
    if (typeof row.occurred_at !== 'string' || Number.isNaN(Date.parse(row.occurred_at))) throw new Error('AuditEntry: the date is not valid');
    if (typeof row.hash !== 'string' || !HASH.test(row.hash) || typeof row.prev_hash !== 'string' || !HASH.test(row.prev_hash)) throw new Error('AuditEntry: a hash is not 64 hex characters');
    const { unit_id: unit, ...rest } = row;
    return Object.freeze(Object.assign(new AuditEntry(), rest, unit ? { unit_id: unit } : {})) as AuditEntry;
  }
}
