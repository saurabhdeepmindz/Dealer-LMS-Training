/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/repositories/progress/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-05
 * @story US-CUS02-004
 * @contract API-PRG-02, API-PRG-04
 * @slice 4  @action new  @kind repository
 */
import type { Progress, ProgressRow } from '../../models/progress.model.js';

/**
 * Class RTM: ST-CUS02-004-BE-05 | US-CUS02-004 | API-PRG-02, API-PRG-04 | criteria none of its own (platform controls apply)
 * @class ProgressRepository
 * In plain words: The only place that reads or writes its table; every query is tenant-scoped and built with bound values. Others use it: No other table or repository
 * holds lesson progress; any epic that reads a lesson state for a customer goes through listByCustomer (tip states are in TipStateRepository of EPIC-CUS-03).
 * @dependencies BaseModel.forTenant (ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export abstract class ProgressRepository {
  /** The rows of one customer inside the tenant, by save time then lesson (no other customer's row, no other tenant's row). */
  abstract listByCustomer(tenantId: string, customerId: string): Promise<Progress[]>;

  /** The row of one lesson for the customer, locked until the end of the transaction, or undefined when there is none. */
  abstract findForUpdate(tenantId: string, customerId: string, lessonId: string): Promise<Progress | undefined>;

  /** Saves a step: one row per tenant, customer and lesson; a second save changes the same row (its id is kept). Gives the stored row. */
  abstract upsertStep(tenantId: string, row: ProgressRow): Promise<Progress>;

  /** Removes at most `limit` rows of the tenant saved before `cutoff` (the oldest first); gives how many went. */
  abstract deleteOlderThan(tenantId: string, cutoff: string, limit: number): Promise<number>;
}
