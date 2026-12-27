/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/repositories/tip-state/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-004-BE-04
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind repository
 */
import type { TipState, TipStateRow } from '../../models/tip-state.model.js';

/**
 * Class RTM: ST-CUS03-004-BE-04 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class TipStateRepository
 * In plain words: The only place that reads or writes the tip_state table; every query is tenant-scoped and built with bound values. No other table or repository holds whether a tip was seen or skipped.
 * @dependencies BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export abstract class TipStateRepository {
  /** The row of one tip of one lesson of one customer inside the tenant, or undefined when there is none. */
  abstract find(tenantId: string, customerId: string, lessonId: string, tipIndex: number): Promise<TipState | undefined>;

  /** The tips of one lesson of one customer inside the tenant, in tip order. */
  abstract listByLesson(tenantId: string, customerId: string, lessonId: string): Promise<TipState[]>;

  /** The tips of the given lessons (the lessons of one stage) of one customer inside the tenant, by lesson then tip. */
  abstract listByStage(tenantId: string, customerId: string, lessonIds: readonly string[]): Promise<TipState[]>;

  /** Saves a tip: one row per tenant, customer, lesson and tip; a second save changes the same row (its id is kept). Gives the stored row. */
  abstract upsert(tenantId: string, row: TipStateRow): Promise<TipState>;
}
