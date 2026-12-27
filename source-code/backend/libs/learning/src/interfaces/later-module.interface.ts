/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/interfaces/later-module.interface.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-007-BE-02
 * @story US-CUS03-007
 * @contract none
 * @slice 7  @action new  @kind service
 */
/** The two later-phase module kinds (hazard scenarios and the reaction-time test). Both are off in the MVP. */
export const LATER_MODULE_KINDS = Object.freeze(['hazard_scenarios', 'reaction_time'] as const);

export type LaterModuleKind = (typeof LATER_MODULE_KINDS)[number];

/** One answer of a scenario clip; supplied or approved by the tenant. */
export interface LaterModuleAnswer {
  readonly answerId: string;
  readonly text: string;
}

/**
 * Class RTM: ST-CUS03-007-BE-02 | US-CUS03-007 | none | criteria none of its own (platform controls apply)
 * @class LaterModule
 * In plain words: The assumed record of a later-phase module (TBD-CUS03-08): its kind, its switch, the address of the clip and the answers. The reaction time itself is
 * held in the browser only and is not part of the record. Nothing here is built on until the later phase is planned.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface LaterModule {
  readonly kind: LaterModuleKind;
  /** True when the tenant has switched the module on. */
  readonly on: boolean;
  readonly clipAddress?: string;
  readonly answers?: readonly LaterModuleAnswer[];
}

const KEYS = ['kind', 'on', 'clipAddress', 'answers'];
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/** True when the value is a well-formed later-phase module record. */
export function isLaterModule(v: unknown): v is LaterModule {
  if (typeof v !== 'object' || v === null) return false;
  const m = v as Record<string, unknown>;
  if (!Object.keys(m).every((k) => KEYS.includes(k))) return false;
  if (!LATER_MODULE_KINDS.includes(m.kind as LaterModuleKind) || typeof m.on !== 'boolean') return false;
  if (m.clipAddress !== undefined && !text(m.clipAddress)) return false;
  if (m.answers === undefined) return true;
  return Array.isArray(m.answers) && m.answers.every((a: unknown) => typeof a === 'object' && a !== null && text((a as LaterModuleAnswer).answerId) && text((a as LaterModuleAnswer).text));
}
