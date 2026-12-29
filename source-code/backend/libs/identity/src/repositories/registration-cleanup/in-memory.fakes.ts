/**
 * @file    in-memory.fakes.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-13
 * @status  built
 * @since   2026-12-30
 * @fix     DEF-PLT-013
 *
 * In plain words: a stand-in for tests of the clean-up job: it records each cutoff and answers with the counts it was given.
 */
import { RegistrationCleanupRepository } from './contract.js';
import type { CleanupCounts } from './contract.js';

export class InMemoryRegistrationCleanupRepository extends RegistrationCleanupRepository {
  readonly cutoffs: Date[] = [];
  counts: CleanupCounts = { codes: 0, registrations: 0 };

  override async removeStale(cutoff: Date): Promise<CleanupCounts> {
    this.cutoffs.push(cutoff);
    return this.counts;
  }
}
