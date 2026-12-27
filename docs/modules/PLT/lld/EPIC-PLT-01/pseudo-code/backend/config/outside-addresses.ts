/**
 * @file    outside-addresses.ts
 * @module  Config
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/outside-addresses.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-016-BE-03
 * @story   US-PLT01-016
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutsideAddresses: (constant). Outside calls: allowed addresses, time-outs, retries, breaker. In plain words: Add the provider's address here when a new provider is added.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * OutsideAddresses: (constant). Outside calls: allowed addresses, time-outs, retries, breaker.
 * In plain words: Add the provider's address here when a new provider is added.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-016 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-016-BE-03
 * @story    US-PLT01-016
 * @subtask  ST-PLT01-016-BE-03
 * @contract none
 * @ac       AC-US-PLT01-016-01
 * @dependencies none (framework only)
 */
export const OutsideAddresses = [
  // TODO: fill from the LLD (constant)
  // TODO: 1 Make AC-SEC-PLT-60 true: Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls only addresses in its configuration.
];
