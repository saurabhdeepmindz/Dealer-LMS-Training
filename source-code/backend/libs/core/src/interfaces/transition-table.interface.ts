/**
 * @file    transition-table.interface.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/interfaces/transition-table.interface.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-005-BE-02
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * TransitionTable: (interface). Status steps, repeated actions and threat notes. In plain words: Declare the table as data next to the entity.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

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
export interface TransitionTable {
  // TODO: members as in the LLD (interface)
  // TODO: 1 Make AC-SEC-PLT-20 true: Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged.
}
