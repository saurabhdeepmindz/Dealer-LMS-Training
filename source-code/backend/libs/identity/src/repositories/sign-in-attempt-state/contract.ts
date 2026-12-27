/**
 * @file    contract.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/sign-in-attempt-state/contract.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-02
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SignInAttemptStateRepository: find, increment, reset. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Helps the platform keep this promise: Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it.
 */

import type { SignInAttemptState } from '../../models/sign-in-attempt-state.model.js';

/** What one failed sign-in tells the store: when it happened, how far back the count reaches, and the lock to set at the limit. */
export interface FailureInput {
  readonly tenantId: string;
  readonly accountId: string;
  readonly at: string;
  readonly windowStart: string;
  readonly maxFailures: number;
  readonly lockedUntil: string;
}

/**
 * SignInAttemptStateRepository: find, increment, reset. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Helps the platform keep this promise: Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-02
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-02
 * @contract none
 * @ac       AC-US-PLT01-009-01
 * @dependencies none (framework only)
 */
export abstract class SignInAttemptStateRepository {
  /** The state of one account of the tenant; undefined when it never failed. */
  abstract find(tenantId: string, accountId: string): Promise<SignInAttemptState | undefined>;

  /**
   * Counts one failure in one step (so two requests cannot both read the same count): a failure older than the window starts the
   * count again at 1; when the new count reaches the limit, locked_until is set. Returns the state after the change.
   */
  abstract increment(input: FailureInput): Promise<SignInAttemptState>;

  /** Clears the count and the lock (a good sign-in, the end of the lock, or an administrator unlock). */
  abstract reset(tenantId: string, accountId: string): Promise<void>;
}
