/**
 * @file    sign-in-attempt-state.model.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/models/sign-in-attempt-state.model.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-03
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SignInAttemptState: (model). Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Helps the platform keep this promise: Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it.
 */

import { BaseModel } from '@libs/database';

export interface SignInAttemptStateRow {
  readonly tenant_id: string;
  readonly account_id: string;
  readonly failed_count: number;
  readonly last_failed_at: string | null;
  readonly locked_until: string | null;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const dateOrNull = (v: unknown): boolean => v === null || (typeof v === 'string' && !Number.isNaN(Date.parse(v)));

/**
 * SignInAttemptState: (model). Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Helps the platform keep this promise: Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-03
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-03
 * @contract none
 * @ac       AC-US-PLT01-009-01
 * @dependencies none (framework only)
 */
export class SignInAttemptState extends BaseModel {
  static readonly tableName = 'sign_in_attempt_state';
  static readonly idColumn = ['tenant_id', 'account_id'];

  account_id!: string;
  failed_count!: number;
  last_failed_at!: string | null;
  locked_until!: string | null;

  static from(row: SignInAttemptStateRow): SignInAttemptState {
    if (!text(row?.tenant_id) || !text(row.account_id)) throw new Error('SignInAttemptState: a field is missing or invalid');
    if (!Number.isInteger(row.failed_count) || row.failed_count < 0) throw new Error('SignInAttemptState: the count must be a whole number from 0');
    if (!dateOrNull(row.last_failed_at) || !dateOrNull(row.locked_until)) throw new Error('SignInAttemptState: a date is not valid');
    return Object.assign(new SignInAttemptState(), row);
  }

  /** A first-time account: no failure, no lock. */
  static empty(tenantId: string, accountId: string): SignInAttemptState {
    return SignInAttemptState.from({ tenant_id: tenantId, account_id: accountId, failed_count: 0, last_failed_at: null, locked_until: null });
  }

  /** True while the lock time has not ended; the end moment itself is already free. */
  isLockedAt(nowMs: number): boolean {
    return this.locked_until !== null && nowMs < Date.parse(this.locked_until);
  }
}
