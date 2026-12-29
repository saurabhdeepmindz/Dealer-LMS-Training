/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/consent-event/contract.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-002-BE-16
 * @story US-CUS01-002
 * @contract none
 * @action new  @kind repository
 */

/**
 * @class ConsentEventRepository
 * In plain words: Adds and reads consent history. It has no update and no delete.
 */
export class ConsentEventRepository {
  /**
   * @story US-CUS01-002  @contract none  @subtask ST-CUS01-002-BE-16
   * In plain words: insert the rows inside the caller's transaction.
   */
  append(): void {
    // TODO: Insert one row for each choice; tenant_id from the context.
  }

  /**
   * @story US-CUS01-002  @contract none  @subtask ST-CUS01-002-BE-16
   * In plain words: read the history of one customer or registration.
   */
  findByOwner(): void {
    // TODO: Tenant filter always on; oldest first.
  }
}
