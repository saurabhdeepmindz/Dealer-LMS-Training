/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-source.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-08
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind port
 */
import { isProgrammeStage } from '../interfaces/programme-definition.interface.js';
import type { ProgrammeStage } from '../interfaces/programme-definition.interface.js';

export interface ProgrammeSourceInput {
  /** The tenant of the verified session. */
  readonly tenantId: string;
}

/** What the content epic gives: the published version and the tenant's stages with their parts, in no particular order. */
export interface PublishedProgramme {
  readonly version: number;
  readonly stages: readonly ProgrammeStage[];
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** True when the owner epic gave a well-formed published programme; the service fails closed on anything else. */
export const isPublishedProgramme = (v: unknown): v is PublishedProgramme =>
  isObject(v) && Object.keys(v).every((k) => k === 'version' || k === 'stages') && typeof v.version === 'number' && Number.isInteger(v.version) && v.version >= 1 && Array.isArray(v.stages) && v.stages.every(isProgrammeStage);

/**
 * Class RTM: ST-CUS03-001-BE-08 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeSourcePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic (published stages of EPIC-CNT-01) gives the real class later
 * through `ContentProgrammeSource`. `InMemoryProgrammeSource` is the stand-in until then; `isPublishedProgramme` checks what comes back.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ProgrammeSourcePort {
  /** The published programme of the tenant: its version and its stages with their parts. */
  readPublished(input: ProgrammeSourceInput): Promise<PublishedProgramme>;
}
