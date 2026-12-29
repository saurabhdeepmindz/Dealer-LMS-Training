/**
 * @file    contract.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-13
 * @status  built
 * @since   2026-12-30
 * @fix     DEF-PLT-013
 *
 * In plain words: removal of codes and unfinished registrations that are no longer needed, for every tenant.
 */
export interface CleanupCounts {
  readonly codes: number;
  readonly registrations: number;
}

export abstract class RegistrationCleanupRepository {
  /**
   * Removes, in one transaction, every code issued before the cutoff and every registration made before it that did not
   * finish: not `used`, or `used` with no customer. Their consent rows go with them. A finished registration and its
   * consent history stay (owner's decision, 30 Dec 2026).
   */
  abstract removeStale(cutoff: Date): Promise<CleanupCounts>;
}
