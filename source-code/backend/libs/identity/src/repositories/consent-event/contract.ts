/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/consent-event/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-16
 * @story US-CUS01-002
 * @contract none
 * @action new  @kind repository
 * @fix DEF-PLT-013
 */
import type { ConsentEventRow } from '../../models/consent-event.model.js';
import type { ConsentOwner } from '../consent-record/contract.js';

/**
 * @class ConsentEventRepository
 * In plain words: adds and reads consent history. It has no update and no delete.
 */
export abstract class ConsentEventRepository {
  /** Adds the rows. Give the handle of the open transaction as `within`, so the history and the choice commit together. */
  abstract append(tenantId: string, rows: readonly ConsentEventRow[], within?: unknown): Promise<void>;

  /** The history of one customer or one registration, oldest first. */
  abstract findByOwner(tenantId: string, owner: ConsentOwner): Promise<ConsentEventRow[]>;
}
