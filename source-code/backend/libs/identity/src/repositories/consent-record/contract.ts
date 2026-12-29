/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/consent-record/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-12
 * @story US-CUS01-002
 * @contract API-AUTH-07
 * @slice 2  @action new  @kind repository
 */
import type { ConsentChannel } from '../../models/consent-event.model.js';
import type { ConsentChoiceKey, ConsentRecord, ConsentRecordRow } from '../../models/consent-record.model.js';

/** Who a consent record belongs to: one customer or one registration. */
export type ConsentOwner = { readonly customerId: string } | { readonly registrationId: string };

/**
 * ConsentRecordRepository: insertChoices, findByOwner, switchOff, attachToCustomer. Keeps the consent choices of a customer.
 * In plain words: stores one row per choice, reads the rows of one owner, switches one choice off with one conditional update (two
 * callers at the same moment cannot both win) and moves the rows of a registration to the customer made from it. The tenant filter is
 * always on; no query text is built from input.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-07 | subtask ST-CUS01-002-BE-12
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-12
 * @contract API-AUTH-07
 * @dependencies BaseModel.forTenant (ST-PLT01-001-BE-10)
 */
export abstract class ConsentRecordRepository {
  /** Stores the rows (one per choice) in the tenant and gives the stored rows. A repeated owner and choice is refused with an error. Each row is added to the history, with the channel it was given on. */
  abstract insertChoices(tenantId: string, rows: readonly ConsentRecordRow[], channel?: ConsentChannel): Promise<ConsentRecord[]>;

  /** The rows of one owner in the tenant, in the order learning-record, messages, improve-lessons; an empty list when none. */
  abstract findByOwner(tenantId: string, owner: ConsentOwner): Promise<ConsentRecord[]>;

  /** Switches a choice of a customer off, only if it is on and it is not the learning record. Gives how many rows changed (0 or 1). */
  abstract switchOff(tenantId: string, customerId: string, choice: ConsentChoiceKey, changedAt: string): Promise<number>;

  /** Moves the rows of a registration to a customer. Gives how many rows moved. */
  abstract attachToCustomer(tenantId: string, registrationId: string, customerId: string): Promise<number>;
}
