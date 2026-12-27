/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/repositories/stage-state/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-002-BE-06
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind repository
 */
import type { StageState, StageStateRow } from '../../models/stage-state.model.js';

/**
 * Class RTM: ST-CUS03-002-BE-06 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class StageStateRepository
 * In plain words: The only place that reads or writes the stage_state table; every query is tenant-scoped and built with bound values. No other table or repository holds the state of a stage for a customer.
 * @dependencies BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export abstract class StageStateRepository {
  /** The row of one stage of one customer inside the tenant, or undefined when there is none. */
  abstract find(tenantId: string, customerId: string, stageId: string): Promise<StageState | undefined>;

  /** The rows of one customer inside the tenant, by save time then stage (no other customer's row, no other tenant's row). */
  abstract listByCustomer(tenantId: string, customerId: string): Promise<StageState[]>;

  /** Saves a stage state: one row per tenant, customer and stage; a second save changes the same row (its id is kept). Gives the stored row. */
  abstract upsert(tenantId: string, row: StageStateRow): Promise<StageState>;
}
