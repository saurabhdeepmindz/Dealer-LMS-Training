/**
 * @file    transition-table.interface.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/interfaces/transition-table.interface.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-005-BE-02
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * TransitionTable: (interface). Status steps, repeated actions and threat notes. In plain words: Declare the table as data next to the entity.
 */

/** The allowed status steps of one kind of item: for each status, the statuses it may move to. */
export interface TransitionTable {
  readonly name: string;
  readonly allowed: Readonly<Record<string, readonly string[]>>;
}

/**
 * TransitionTable: (interface). Status steps, repeated actions and threat notes.
 * In plain words: Declare the table as data next to the entity.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-005-BE-02
 * @story    US-PLT01-005
 * @subtask  ST-PLT01-005-BE-02
 * @contract none
 * @ac       AC-US-PLT01-005-01
 * @dependencies none (framework only)
 */
/** Makes a table and checks it: every target is itself a listed status, no step from a status to itself, no empty table. The result is frozen. */
export function defineTransitionTable(name: string, allowed: Readonly<Record<string, readonly string[]>>): TransitionTable {
  if (typeof name !== 'string' || name.trim() === '') throw new Error('Transition table needs a name');
  const statuses = Object.keys(allowed ?? {});
  if (statuses.length === 0) throw new Error(`Transition table "${name}" has no status`);
  const copy: Record<string, readonly string[]> = {};
  for (const from of statuses) {
    const targets = [...allowed[from]];
    for (const to of targets) {
      if (!statuses.includes(to)) throw new Error(`Transition table "${name}": ${from} -> ${to}, but ${to} is not a listed status`);
      if (to === from) throw new Error(`Transition table "${name}": ${from} -> ${to} is a step to itself`);
    }
    copy[from] = Object.freeze(targets);
  }
  return Object.freeze({ name, allowed: Object.freeze(copy) });
}
