/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/consent-event.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-16
 * @story US-CUS01-002
 * @contract none
 * @action new  @kind model
 * @fix DEF-PLT-013
 */
import { BaseModel } from '@libs/database';
import type { ConsentChoiceKey } from './consent-record.model.js';

export type ConsentChannel = 'kiosk' | 'phone';

/** The columns of one history row. `channel` is null for a withdrawal and for rows copied from before the history. */
export interface ConsentEventRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly customer_id: string | null;
  readonly registration_id: string | null;
  readonly choice: ConsentChoiceKey;
  readonly given: boolean;
  readonly notice_version: string;
  readonly language_shown: string;
  readonly channel: ConsentChannel | null;
  readonly changed_at: string;
}

/**
 * @class ConsentEvent
 * In plain words: one consent choice as it was at one moment. Never changed: the application role can only read and add.
 */
export class ConsentEvent extends BaseModel {
  static readonly tableName = 'consent_event';

  id!: string;
  customer_id!: string | null;
  registration_id!: string | null;
  choice!: ConsentChoiceKey;
  given!: boolean;
  notice_version!: string;
  language_shown!: string;
  channel!: ConsentChannel | null;
  changed_at!: string;
}
