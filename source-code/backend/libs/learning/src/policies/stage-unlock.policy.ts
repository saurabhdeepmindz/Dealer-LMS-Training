/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/stage-unlock.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-002-BE-02
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind policy
 */
import { PolicyLookupException } from '../errors/policy-lookup.exception.js';
import { StageLockedException } from '../errors/stage-locked.exception.js';
import { isProgrammeSettings } from '../ports/programme-settings.port.js';
import type { ProgrammeSettingsPort } from '../ports/programme-settings.port.js';
import { isPublishedProgramme } from '../ports/programme-source.port.js';
import type { ProgrammeSourcePort } from '../ports/programme-source.port.js';
import type { StageStateRepository } from '../repositories/stage-state/contract.js';

/**
 * Class RTM: ST-CUS03-002-BE-02 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class StageUnlockPolicy
 * @owasp A01 AC-SEC-CUS-05-03
 * @owasp A04 AC-SEC-CUS-05-06
 * Control (A01): A locked stage is refused on a direct call: the lock is a server rule [New (epic-specific stage lock, thrown as AccessDeniedException of LLD-EPIC-PLT-01)]
 * Control (A04): A failed setting or permission lookup refuses (fail closed) [Reuse FailClosedRunner (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story in one small place: the unlock order. A stage is open when it is the first, when the one before it is done, when it is done itself (a review changes nothing) or when the tenant turned the order off; the lookups run in the fail-closed runner and a failed one raises PolicyLookupException, never an open stage. A locked stage is refused on a direct call (403, the same body as a stage that does not exist) and the refusal is written to the audit trail; the lock is a server rule, not only a screen rule.
 * @dependencies ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); StageStateRepository.listByCustomer (ST-CUS03-002-BE-06); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); StageUnlockPolicy.isOpen (ST-CUS03-002-BE-02); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
/** What the policy needs of FailClosedRunner.run (platform security library); the real class satisfies it. An empty result (undefined or null), a throw and a time-out are all a refusal. */
export interface FailClosedRun {
  run<T>(check: () => T | Promise<T>, detail?: { tenant?: string; route?: string }): Promise<{ readonly allowed: true; readonly value: T } | { readonly allowed: false }>;
}

/** What the policy needs of AuditWriter.recordRefusal (platform audit library). */
export interface RefusalAudit {
  recordRefusal(event: { readonly what: string; readonly actorId?: string; readonly tenantId?: string }): Promise<unknown>;
}

export interface StageUnlockDeps {
  readonly source: Pick<ProgrammeSourcePort, 'readPublished'>;
  readonly settings: Pick<ProgrammeSettingsPort, 'read'>;
  readonly states: Pick<StageStateRepository, 'listByCustomer'>;
  readonly runner: FailClosedRun;
  readonly audit: RefusalAudit;
}

/** The input of the pure rule: the visible stages in the tenant's order, the stages the customer has finished and the unlock switch. */
export interface OpenStagesInput {
  readonly stageIds: readonly string[];
  readonly doneIds: readonly string[];
  readonly unlockInOrder: boolean;
}

export class StageUnlockPolicy {
  constructor(private readonly deps: StageUnlockDeps) {}

  /**
   * True when the customer may open the stage. The lookups run inside the fail-closed runner: when the setting, the programme or the stage states cannot be read, are
   * badly shaped or take too long, PolicyLookupException is raised and no stage is ever answered as open. An unknown, hidden or other tenant's stage is simply closed.
   */
  async isOpen(tenantId: string, customerId: string, stageId: string): Promise<boolean> {
    const outcome = await this.deps.runner.run(() => this.lookup(tenantId, customerId), { tenant: tenantId, route: 'stage-unlock' });
    if (!outcome.allowed) throw new PolicyLookupException();
    return this.openStages(outcome.value).includes(stageId);
  }

  /** Lets an open stage through; refuses a locked one with StageLockedException (403, the same body as a missing stage) after writing a refusal entry. */
  async assertOpen(tenantId: string, customerId: string, stageId: string): Promise<void> {
    let open = false;
    try {
      open = await this.isOpen(tenantId, customerId, stageId);
    } catch (e) {
      await this.audit(tenantId, customerId);
      throw e;
    }
    if (open) return;
    await this.audit(tenantId, customerId);
    throw new StageLockedException();
  }

  /** The ids of the stages that are open: the first, each one after a done stage, a done stage itself (for review); all of them when the order is off. */
  openStages(input: OpenStagesInput): string[] {
    if (!input.unlockInOrder) return [...input.stageIds];
    const done = new Set(input.doneIds);
    const open: string[] = [];
    input.stageIds.forEach((id, i) => {
      if (i === 0 || done.has(input.stageIds[i - 1] as string) || done.has(id)) open.push(id);
    });
    return open;
  }

  private async lookup(tenantId: string, customerId: string): Promise<OpenStagesInput> {
    const [published, settings, rows] = await Promise.all([
      this.deps.source.readPublished({ tenantId }),
      this.deps.settings.read({ tenantId }),
      this.deps.states.listByCustomer(tenantId, customerId),
    ]);
    if (!isPublishedProgramme(published) || !isProgrammeSettings(settings)) throw new Error('StageUnlockPolicy: a lookup answered something else than the contract says');
    const stageIds = published.stages.filter((s) => !s.hidden).sort((a, b) => a.order - b.order).map((s) => s.stageId);
    return { stageIds, doneIds: rows.filter((r) => r.state === 'done').map((r) => r.stage_id), unlockInOrder: settings.unlockInOrder };
  }

  /** Writes the refusal entry; a failure to write it never turns the refusal into an open stage. */
  private async audit(tenantId: string, customerId: string): Promise<void> {
    try {
      await this.deps.audit.recordRefusal({ what: 'stage_locked', actorId: customerId, tenantId });
    } catch {
      /* the refusal stands even when the entry cannot be written */
    }
  }
}
