/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/stage-completion-reader.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-08
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS06-005-BE-08 | US-CUS06-005 | none | criteria none of its own (platform controls apply)
 * @class StageCompletionReaderPort
 * In plain words: The door to the programme epic (API-PRG-06): the stages the customer has not finished yet. An empty list means every stage is done. Same shape as the door the certificate epic reads.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface StageCompletionReaderPort {
  /** The ids of the stages the customer has not finished; empty when all are done. */
  openStages(tenantId: string, customerId: string): Promise<readonly string[]>;
}

export const STAGE_COMPLETION_METHODS = ['openStages'] as const;

export const isOpenStageList = (v: unknown): v is readonly string[] => Array.isArray(v) && v.every((s) => typeof s === 'string' && s.trim() !== '');

export const isStageCompletionReaderPort = (v: unknown): v is StageCompletionReaderPort => typeof v === 'object' && v !== null && typeof (v as Record<string, unknown>).openStages === 'function';
