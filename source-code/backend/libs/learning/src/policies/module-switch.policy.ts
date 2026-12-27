/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/module-switch.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-007-BE-01
 * @story US-CUS03-007
 * @contract none
 * @slice 7  @action new  @kind policy
 */
import type { MaskedLogger } from '@libs/observability';
import { ModuleSwitchedOffException } from '../errors/module-switched-off.exception.js';
import { isLaterModule } from '../interfaces/later-module.interface.js';
import type { LaterModule, LaterModuleKind } from '../interfaces/later-module.interface.js';
import { isProgrammeSettings } from '../ports/programme-settings.port.js';
import type { ProgrammeSettingsPort } from '../ports/programme-settings.port.js';

export interface ModuleSwitchDeps {
  readonly settings: Pick<ProgrammeSettingsPort, 'read'>;
  /** The platform masked logger; the policy writes counts only. */
  readonly logger: Pick<MaskedLogger, 'log' | 'warn'>;
}

const copy = (m: LaterModule): LaterModule => ({
  kind: m.kind,
  on: m.on,
  ...(m.clipAddress !== undefined ? { clipAddress: m.clipAddress } : {}),
  ...(m.answers !== undefined ? { answers: m.answers.map((a) => ({ answerId: a.answerId, text: a.text })) } : {}),
});

/**
 * Class RTM: ST-CUS03-007-BE-01 | US-CUS03-007 | none | criteria AC-SEC-CUS-03-X-05
 * @class ModuleSwitchPolicy
 * @owasp A02 AC-SEC-CUS-03-X-05
 * Control (A02): No child data and no reaction time reach a log [Reuse SensitiveFieldList, MaskedLogger (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform keeps later-phase modules switched off in the MVP and ready for later) in one small place, so that the services stay short.
 * A later-phase module is offered only when the tenant has switched it on; a switch that cannot be read counts as off; a request for a module that is off raises a 404
 * that looks like a missing item. A module passes exactly as the tenant supplied it, a record with a field outside its list (a reaction time, a pass mark, a child's name) is
 * dropped, and only counts are written to the log.
 * @dependencies ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); SensitiveFieldList (LLD-EPIC-PLT-01, ST-PLT01-011-BE-01); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ModuleSwitchPolicy {
  constructor(private readonly deps: ModuleSwitchDeps) {}

  /** True only when the tenant has switched the module on; a missing or unreadable switch is off (fail closed). */
  async isOn(tenantId: string, kind: LaterModuleKind): Promise<boolean> {
    return (await this.switchedOn(tenantId)).includes(kind);
  }

  /** Keeps only the modules that are on for the tenant, as supplied, and counts the rest; later-phase modules that are off are left out. */
  async filterOn(tenantId: string, modules: readonly LaterModule[]): Promise<readonly LaterModule[]> {
    const on = await this.switchedOn(tenantId);
    const kept = modules.filter((m) => isLaterModule(m) && m.on && on.includes(m.kind)).map(copy);
    this.deps.logger.log('later-phase modules filtered', { offered: kept.length, leftOut: modules.length - kept.length });
    return kept;
  }

  /** A request for a module that is switched off raises ModuleSwitchedOffException (404). */
  async assertOn(tenantId: string, kind: LaterModuleKind): Promise<void> {
    if (!(await this.isOn(tenantId, kind))) throw new ModuleSwitchedOffException();
  }

  private async switchedOn(tenantId: string): Promise<readonly LaterModuleKind[]> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') return [];
    try {
      const settings = await this.deps.settings.read({ tenantId });
      if (isProgrammeSettings(settings)) return settings.modulesOn;
      this.deps.logger.warn('module switches are not as the contract says; treated as off');
    } catch {
      this.deps.logger.warn('module switches could not be read; treated as off');
    }
    return [];
  }
}
