/**
 * @file    in-memory.fakes.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a test double of SignInAttemptStateRepository that keeps the counts in memory (same promises as the database).
 */
import { SignInAttemptState } from '../../models/sign-in-attempt-state.model.js';
import { SignInAttemptStateRepository } from './contract.js';
import type { FailureInput } from './contract.js';

const keyOf = (tenantId: string, accountId: string): string => `${tenantId}|${accountId}`;

export class InMemorySignInAttemptStateRepository extends SignInAttemptStateRepository {
  readonly rows = new Map<string, SignInAttemptState>();

  override async find(tenantId: string, accountId: string): Promise<SignInAttemptState | undefined> {
    return this.rows.get(keyOf(tenantId, accountId));
  }

  override async increment(i: FailureInput): Promise<SignInAttemptState> {
    const old = this.rows.get(keyOf(i.tenantId, i.accountId));
    const fresh = !old || old.last_failed_at === null || Date.parse(old.last_failed_at) < Date.parse(i.windowStart);
    const count = fresh ? 1 : old.failed_count + 1;
    const lockedUntil = count >= i.maxFailures ? i.lockedUntil : (old?.locked_until ?? null);
    const next = SignInAttemptState.from({ tenant_id: i.tenantId, account_id: i.accountId, failed_count: count, last_failed_at: i.at, locked_until: lockedUntil });
    this.rows.set(keyOf(i.tenantId, i.accountId), next);
    return next;
  }

  override async reset(tenantId: string, accountId: string): Promise<void> {
    this.rows.delete(keyOf(tenantId, accountId));
  }
}
