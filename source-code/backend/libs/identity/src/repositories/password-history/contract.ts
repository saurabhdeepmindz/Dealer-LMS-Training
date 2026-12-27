/**
 * @file    contract.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/password-history/contract.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-06
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * PasswordHistoryRepository: recent, add. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Used by PasswordPolicy.
 */

/** One earlier password of an account: its salted hash only, never the password. */
export interface PasswordHistoryEntry {
  readonly id: string;
  readonly tenantId: string;
  readonly accountId: string;
  readonly hash: string;
  readonly createdAt: string;
}

/**
 * PasswordHistoryRepository: recent, add. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Used by PasswordPolicy.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-06
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-06
 * @contract none
 * @ac       AC-US-PLT01-009-02
 * @dependencies none (framework only)
 */
export abstract class PasswordHistoryRepository {
  /** The hashes of the newest `limit` passwords of the account, newest first. */
  abstract recent(tenantId: string, accountId: string, limit: number): Promise<string[]>;

  /** Keeps one more password hash for the account. A repeated id is refused with an error. */
  abstract add(entry: PasswordHistoryEntry): Promise<void>;
}
