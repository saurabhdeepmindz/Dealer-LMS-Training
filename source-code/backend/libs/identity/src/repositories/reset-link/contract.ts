/**
 * @file    contract.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/reset-link/contract.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-08
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ResetLinkRepository: save, findByHash, markUsed. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Used by ResetLinkService.
 */

/** One reset link as stored: the hash of its value, never the value. */
export interface ResetLinkRecord {
  readonly id: string;
  readonly tenantId: string;
  readonly accountId: string;
  readonly tokenHash: string;
  readonly expiresAt: string;
  readonly usedAt: string | null;
  readonly createdAt: string;
}

/**
 * ResetLinkRepository: save, findByHash, markUsed. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Used by ResetLinkService.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-08
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-08
 * @contract none
 * @ac       AC-US-PLT01-009-02
 * @dependencies none (framework only)
 */
export abstract class ResetLinkRepository {
  /** Keeps a new link (the hash of its value). A repeated id or a repeated hash is refused with an error. */
  abstract save(link: ResetLinkRecord): Promise<void>;

  /** The link with this value hash in this tenant, used or not, expired or not; undefined when none. The caller decides. */
  abstract findByHash(tenantId: string, tokenHash: string): Promise<ResetLinkRecord | undefined>;

  /** Marks the link used, in one step, only if it was not used before. True when this call used it; false when it was already used. */
  abstract markUsed(tenantId: string, id: string, usedAt: string): Promise<boolean>;
}
