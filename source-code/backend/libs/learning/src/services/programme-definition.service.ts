/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/programme-definition.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-05
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind service
 */
import { LATER_MODULE_KINDS } from '../interfaces/later-module.interface.js';
import { isProgrammeDefinition } from '../interfaces/programme-definition.interface.js';
import type { ProgrammeDefinition } from '../interfaces/programme-definition.interface.js';
import type { ModuleSwitchPolicy } from '../policies/module-switch.policy.js';
import { isProgrammeSettings } from '../ports/programme-settings.port.js';
import type { ProgrammeSettings, ProgrammeSettingsPort } from '../ports/programme-settings.port.js';
import { isPublishedProgramme } from '../ports/programme-source.port.js';
import type { ProgrammeSourcePort, PublishedProgramme } from '../ports/programme-source.port.js';
import type { ProgrammeEtag } from './programme-etag.service.js';

/** What the service needs of FailClosedRunner (platform security library); the real class satisfies it. */
export interface FailClosed {
  runOrThrow<T>(check: () => T | Promise<T>, detail?: { tenant?: string; route?: string }): Promise<T>;
}

export interface ProgrammeDefinitionDeps {
  readonly tenant: { requireTenant(): string };
  readonly source: Pick<ProgrammeSourcePort, 'readPublished'>;
  readonly settings: Pick<ProgrammeSettingsPort, 'read'>;
  readonly switches: Pick<ModuleSwitchPolicy, 'filterOn'>;
  readonly etag: Pick<ProgrammeEtag, 'forVersion'>;
  readonly runner: FailClosed;
}

/** The answer: the programme and its ETag. It holds no customer data. */
export interface ProgrammeAnswer {
  readonly definition: ProgrammeDefinition;
  readonly etag: string;
}

/**
 * Class RTM: ST-CUS03-001-BE-05 | US-CUS03-001 | none | criteria AC-SEC-CUS-05-02, AC-SEC-CUS-05-06
 * @class ProgrammeDefinitionService
 * @owasp A01 AC-SEC-CUS-05-02
 * @owasp A04 AC-SEC-CUS-05-06
 * Control (A01): Tenant and customer come from the session, never from a request value [Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01)]
 * Control (A04): A failed lookup refuses; no stage is open by default [Reuse FailClosedRunner (LLD-EPIC-PLT-01)]
 * In plain words: Serves the programme of the signed-in tenant: it takes the tenant from the session (there is no argument to change), reads the published stages and the
 * tenant's settings inside the fail-closed runner (a failed or bad lookup refuses and no stage is returned), keeps the later-phase modules the tenant switched on,
 * leaves the hidden stages out, orders the stages as the tenant did and asks for the ETag. The answer holds no customer data.
 * @dependencies ProgrammeSourcePort.readPublished (ST-CUS03-001-BE-08); ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); ModuleSwitchPolicy.filterOn (ST-CUS03-007-BE-01); ProgrammeEtag.forVersion (ST-CUS03-001-BE-06); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeDefinitionService {
  constructor(private readonly deps: ProgrammeDefinitionDeps) {}

  /** Reads the programme of the tenant of the session. It throws at once when there is no tenant in the session. */
  read(): Promise<ProgrammeAnswer> {
    const tenantId = this.deps.tenant.requireTenant();
    return this.load(tenantId);
  }

  private async load(tenantId: string): Promise<ProgrammeAnswer> {
    const { published, settings } = await this.deps.runner.runOrThrow(() => this.lookups(tenantId), { tenant: tenantId, route: 'programme' });
    const candidates = LATER_MODULE_KINDS.map((kind) => ({ kind, on: true }));
    const modules = (await this.deps.switches.filterOn(tenantId, candidates)).map((m) => m.kind);
    const stages = published.stages.filter((s) => !s.hidden).sort((a, b) => a.order - b.order);
    const definition: ProgrammeDefinition = { version: published.version, unlockInOrder: settings.unlockInOrder, stages, modules };
    if (!isProgrammeDefinition(definition)) throw new Error('ProgrammeDefinitionService.read: the programme is not as the contract says');
    return { definition, etag: this.deps.etag.forVersion(tenantId, definition.version, [...modules, settings.unlockInOrder ? 'unlock-in-order' : 'unlock-free']) };
  }

  private async lookups(tenantId: string): Promise<{ published: PublishedProgramme; settings: ProgrammeSettings }> {
    const [published, settings] = await Promise.all([this.deps.source.readPublished({ tenantId }), this.deps.settings.read({ tenantId })]);
    if (!isPublishedProgramme(published) || !isProgrammeSettings(settings)) throw new Error('ProgrammeDefinitionService: a lookup answered something else than the contract says');
    return { published, settings };
  }
}
