/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/consent-event.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-002-BE-16
 * @story US-CUS01-002
 * @contract none
 * @action new  @kind model
 */

import { BaseModel } from '@libs/database';

/**
 * @class ConsentEvent
 * In plain words: One consent choice as it was at one moment. Never changed.
 */
export class ConsentEvent extends BaseModel {
  /**
   * @story US-CUS01-002  @contract none  @subtask ST-CUS01-002-BE-16
   * In plain words: name the table.
   */
  tableName(): void {
    // TODO: Return consent_event; columns as in the migration.
  }
}
