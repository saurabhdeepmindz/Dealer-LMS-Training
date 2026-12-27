/**
 * @file    outside-addresses.ts
 * @module  Config
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/outside-addresses.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-016-BE-03
 * @story   US-PLT01-016
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutsideAddresses: (constant). Outside calls: allowed addresses, time-outs, retries, breaker. In plain words: Add the provider's address here when a new provider is added.
 */

/**
 * The destinations the server may call, by name. Add the provider's name and its public https address here when a
 * new provider is added (the story that adds the provider does it). The list is frozen: nothing can add an
 * address while the service runs, and a request can only name an entry (AddressAllowList). No provider is
 * chosen yet, so the list is empty and every outside call is refused.
 */
export const OutsideAddresses: Readonly<Record<string, string>> = Object.freeze({});
