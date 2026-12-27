/**
 * @file    contract.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/credential/contract.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-008-BE-07
 * @story   US-PLT01-008
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CredentialRepository: save, findByOwner. Secrets: salted hashes and secure random. In plain words: Identity epics store a password or token hash through it.
 */

import type { Credential, CredentialKind } from '../../models/credential.model.js';

/**
 * CredentialRepository: save, findByOwner. Secrets: salted hashes and secure random.
 * In plain words: Identity epics store a password or token hash through it.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-008 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-008-BE-07
 * @story    US-PLT01-008
 * @subtask  ST-PLT01-008-BE-07
 * @contract none
 * @ac       AC-US-PLT01-008-01
 * @dependencies none (framework only)
 */
export abstract class CredentialRepository {
  /** Saves a credential (a hash only). A repeated id is refused with an error. */
  abstract save(credential: Credential): Promise<void>;

  /** The newest credential of this owner and kind in the tenant; undefined when there is none. */
  abstract findByOwner(tenantId: string, ownerId: string, kind: CredentialKind): Promise<Credential | undefined>;
}
