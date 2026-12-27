/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/tip-transition.table.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-004-BE-02
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS03-004-BE-02 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class TipTransitionTable
 * In plain words: Keeps one rule of the story in one small place: the steps a tip may take, as data for the platform status policy. A tip goes from not started to seen or skipped and from skipped to seen; seen is final, so a skipped tip stays 'not seen' until the customer goes back to it.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
/** The shape the platform status policy reads (the same as `TransitionTable` of the core library, written here because a learning class may not import the core layer). */
export interface TipTransitionShape {
  readonly name: string;
  readonly allowed: Readonly<Record<string, readonly string[]>>;
}

const freezeAll = (allowed: Record<string, readonly string[]>): Readonly<Record<string, readonly string[]>> => {
  const copy: Record<string, readonly string[]> = {};
  for (const from of Object.keys(allowed)) copy[from] = Object.freeze([...(allowed[from] as readonly string[])]);
  return Object.freeze(copy);
};

export class TipTransitionTable {
  /** The table as data: the status policy of the platform answers every step from it. */
  static readonly TABLE: TipTransitionShape = Object.freeze({ name: 'tip_state', allowed: freezeAll({ not_started: ['seen', 'skipped'], skipped: ['seen'], seen: [] }) });

  /** True only for a listed step; staying in the same state is no step. Names from the object prototype never match. */
  static canMove(from: string, to: string): boolean {
    if (typeof from !== 'string' || typeof to !== 'string' || !Object.hasOwn(TipTransitionTable.TABLE.allowed, from)) return false;
    return (TipTransitionTable.TABLE.allowed[from] as readonly string[]).includes(to);
  }
}
