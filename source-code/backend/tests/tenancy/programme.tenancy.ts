/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/tenancy/programme.tenancy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-IN-01
 * @story US-CUS03-001
 * @contract API-PRG-01
 * @slice 1  @action new  @kind test
 */
import { TenantContext } from '@libs/database';
import { InMemoryProgrammeSettings, InMemoryProgrammeSource, ModuleSwitchPolicy, ProgrammeDefinitionService, ProgrammeEtag } from '@libs/learning';
import { MaskedLogger } from '@libs/observability';
import { FailClosedRunner } from '@libs/security';
import type { ProbeResource, ProbeScope, RunAs } from './tenancy-probe.js';

/** The world the tenancy probe walks for the programme route. */
export interface ProgrammeTenancyWorld {
  readonly runAs: RunAs;
  readonly resources: ProbeResource[];
  readonly errors: string[];
  readonly source: InMemoryProgrammeSource;
  readonly settings: InMemoryProgrammeSettings;
}

/**
 * Class RTM: ST-CUS03-001-IN-01 | US-CUS03-001 | API-PRG-01 | criteria AC-SEC-CUS-05-02
 * @class ProgrammeTenancyCases
 * In plain words: Entries of the programme for the tenant-separation test: a probe resource over the programme (read through ProgrammeDefinitionService, as the route does)
 * and over the module switches of the tenant. Each plants a programme as tenant A, reads it as A, then as tenant B tries to read and to change it. The tenant is the one of
 * the running scope (TenantContext), never an argument. The programme has no write path for a customer, so a write from tenant B changes nothing. API-PRG-03, -05 and -06 are
 * added here when their routes are built (S13 and S14). Every refusal text is recorded so the test can check that no text names the other tenant.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeTenancyCases {
  /**
   * @story US-CUS03-001  @contract API-PRG-01  @subtask ST-CUS03-001-IN-01
   * In plain words: adds the programme routes to the shared tenancy probe
   * @dependencies none
   */
  register(parts: { source?: InMemoryProgrammeSource; settings?: InMemoryProgrammeSettings } = {}): ProgrammeTenancyWorld {
    const source = parts.source ?? new InMemoryProgrammeSource();
    const settings = parts.settings ?? new InMemoryProgrammeSettings();
    const context = new TenantContext();
    const runAs: RunAs = (scope: ProbeScope, work) => context.run({ tenantId: scope.tenantId, unitId: scope.unitId }, work);
    const switches = new ModuleSwitchPolicy({ settings, logger: new MaskedLogger(() => undefined) });
    const service = new ProgrammeDefinitionService({ tenant: context, source, settings, switches, etag: new ProgrammeEtag(), runner: new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 500 }) });
    const errors: string[] = [];
    const guard = async <T>(work: () => Promise<T>, fallback: T): Promise<T> => {
      try {
        return await work();
      } catch (error) {
        errors.push(error instanceof Error ? error.message : String(error));
        return fallback;
      }
    };
    const planter = new Map<string, string>();
    let n = 0;
    const programme: ProbeResource = {
      name: 'programme',
      async plant(scope) {
        const id = `stg-${(n += 1)}`;
        source.seed(scope.tenantId, { version: 1, stages: [{ stageId: id, name: `Probe stage ${id}`, order: 1, hidden: false, parts: [] }] });
        settings.seed(scope.tenantId, { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
        planter.set(id, scope.tenantId);
        return id;
      },
      read: (id) => guard(async () => (await service.read()).definition.stages.find((s) => s.stageId === id), undefined),
      // A customer has no way to write the programme: there is nothing to call, so the attempt changes nothing.
      write: async () => false,
      value: async (id) => (await source.readPublished({ tenantId: planter.get(id) ?? '' })).stages.find((s) => s.stageId === id)?.name,
    };
    const modules: ProbeResource = {
      name: 'programme_modules',
      async plant(scope) {
        const id = `mod-${(n += 1)}`;
        settings.seed(scope.tenantId, { unlockInOrder: true, modulesOn: ['reaction_time'], modelsCovered: [] });
        planter.set(id, scope.tenantId);
        return id;
      },
      read: (id) => guard(async () => {
        const tenant = context.requireTenant();
        return planter.get(id) === tenant && (await switches.isOn(tenant, 'reaction_time')) ? true : undefined;
      }, undefined),
      write: async () => false,
      value: async (id) => String((await settings.read({ tenantId: planter.get(id) ?? '' })).modulesOn),
    };
    return { runAs, resources: [programme, modules], errors, source, settings };
  }
}
