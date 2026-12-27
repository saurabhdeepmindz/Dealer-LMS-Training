/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-settings.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-11
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind port
 */
import { LATER_MODULE_KINDS } from '../interfaces/later-module.interface.js';
import type { LaterModuleKind } from '../interfaces/later-module.interface.js';

export interface ProgrammeSettingsInput {
  /** The tenant of the verified session. */
  readonly tenantId: string;
}

/** The tenant's settings that the programme needs: the unlock switch, the later-phase modules switched on and the vehicle models covered. */
export interface ProgrammeSettings {
  readonly unlockInOrder: boolean;
  readonly modulesOn: readonly LaterModuleKind[];
  readonly modelsCovered: readonly string[];
}

/** True when the owner epic gave well-formed programme settings; the service fails closed on anything else. */
export const isProgrammeSettings = (v: unknown): v is ProgrammeSettings => {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
  const s = v as Record<string, unknown>;
  if (!Object.keys(s).every((k) => ['unlockInOrder', 'modulesOn', 'modelsCovered'].includes(k)) || typeof s.unlockInOrder !== 'boolean') return false;
  const kinds = Array.isArray(s.modulesOn) && s.modulesOn.every((m: unknown) => LATER_MODULE_KINDS.includes(m as LaterModuleKind));
  return kinds && Array.isArray(s.modelsCovered) && s.modelsCovered.every((m: unknown) => typeof m === 'string' && m.trim() !== '');
};

/**
 * Class RTM: ST-CUS03-001-BE-11 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeSettingsPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic (the tenant settings of EPIC-TEN-01, `programme`) gives the
 * real class later. `InMemoryProgrammeSettings` is the stand-in until then; `isProgrammeSettings` checks what comes back.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ProgrammeSettingsPort {
  /** The programme settings of the tenant. */
  read(input: ProgrammeSettingsInput): Promise<ProgrammeSettings>;
}
