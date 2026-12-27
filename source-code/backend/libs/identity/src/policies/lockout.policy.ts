/**
 * @file    lockout.policy.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/policies/lockout.policy.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-01
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * LockoutPolicy: recordFailure, isLocked, unlock. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Sign-in service of the staff epic calls isLocked before checking the password and recordFailure after a miss.
 */

import type { SignInAttemptState } from '../models/sign-in-attempt-state.model.js';
import type { SignInAttemptStateRepository } from '../repositories/sign-in-attempt-state/contract.js';

/** The numbers come from SecurityConfig.lockout(); the class never holds a number of its own. */
export interface LockoutLimits {
  readonly maxFailures: number;
  readonly windowSeconds: number;
  readonly lockSeconds: number;
}

/** The audit door (AuditWriter.record fits it). */
export interface LockoutAudit {
  record(event: { kind: 'action'; what: string; result: 'applied'; actorId?: string; tenantId?: string }): Promise<unknown>;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const whole = (v: unknown): boolean => typeof v === 'number' && Number.isInteger(v) && v >= 1;

/**
 * LockoutPolicy: recordFailure, isLocked, unlock. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Sign-in service of the staff epic calls isLocked before checking the password and recordFailure after a miss.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-01
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-01
 * @contract none
 * @ac       AC-US-PLT01-009-01
 * @owasp A07 AC-SEC-PLT-39
 * @dependencies SignInAttemptStateRepository.increment, SecurityConfig.lockout, AuditWriter.record
 */
export class LockoutPolicy {
  constructor(
    private readonly states: SignInAttemptStateRepository,
    private readonly limits: () => LockoutLimits,
    private readonly audit: LockoutAudit,
    private readonly now: () => number,
  ) {}

  /** Counts one failed sign-in; sets the lock at the limit and writes one audit line when it does. */
  async recordFailure(tenantId: string, accountId: string): Promise<SignInAttemptState> {
    this.check(tenantId, accountId);
    const limits = this.settings();
    const at = this.now();
    const state = await this.states.increment({
      tenantId, accountId, at: new Date(at).toISOString(), windowStart: new Date(at - limits.windowSeconds * 1000).toISOString(),
      maxFailures: limits.maxFailures, lockedUntil: new Date(at + limits.lockSeconds * 1000).toISOString(),
    });
    if (state.failed_count === limits.maxFailures) {
      await this.audit.record({ kind: 'action', what: `account locked after ${limits.maxFailures} failed sign-ins`, result: 'applied', actorId: accountId, tenantId });
    }
    return state;
  }

  /** True while the lock holds. A lock whose time has passed is cleared here (the time-out way to unlock). */
  async isLocked(tenantId: string, accountId: string): Promise<boolean> {
    this.check(tenantId, accountId);
    this.settings();
    const state = await this.states.find(tenantId, accountId);
    if (!state || state.locked_until === null) return false;
    if (state.isLockedAt(this.now())) return true;
    await this.states.reset(tenantId, accountId);
    return false;
  }

  /** The administrator way to unlock: clears the count and the lock, and writes who did it. */
  async unlock(tenantId: string, accountId: string, administratorId: string): Promise<void> {
    this.check(tenantId, accountId);
    if (!text(administratorId)) throw new Error('LockoutPolicy.unlock: say who unlocks the account');
    await this.states.reset(tenantId, accountId);
    await this.audit.record({ kind: 'action', what: `account ${accountId} unlocked`, result: 'applied', actorId: administratorId, tenantId });
  }

  private settings(): LockoutLimits {
    const l = this.limits();
    if (!whole(l?.maxFailures) || !whole(l.windowSeconds) || !whole(l.lockSeconds)) throw new Error('LockoutPolicy: the lock-out settings are not valid');
    return l;
  }

  private check(tenantId: string, accountId: string): void {
    if (!text(tenantId) || !text(accountId)) throw new Error('LockoutPolicy: give a tenant and an account');
  }
}
