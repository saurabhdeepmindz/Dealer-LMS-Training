/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/scheduler-job/src/services/code-cleanup.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-13
 * @story US-CUS01-004
 * @contract none (timed job)
 * @action new  @kind service
 * @fix DEF-PLT-013
 */
import type { RegistrationCleanupRepository } from '@libs/identity';

export interface CodeCleanupDeps {
  readonly stale: RegistrationCleanupRepository;
  /** Writes the one entry of a run that removed something, in the platform's own audit chain. */
  readonly record: (what: string) => Promise<unknown>;
  readonly keepSeconds: number;
  readonly now: () => number;
}

/**
 * @class CodeCleanup
 * In plain words: removes the codes and the unfinished registrations older than the keeping time (24 hours in the HLD for
 * codes; the owner's decision for registrations), and audits how many, never whose.
 */
export class CodeCleanup {
  constructor(private readonly deps: CodeCleanupDeps) {}

  async run(): Promise<{ codes: number; registrations: number }> {
    const counts = await this.deps.stale.removeStale(new Date(this.deps.now() - this.deps.keepSeconds * 1000));
    if (counts.codes + counts.registrations > 0) await this.deps.record(`code cleanup: removed ${counts.codes} codes and ${counts.registrations} unfinished registrations`);
    return counts;
  }
}
