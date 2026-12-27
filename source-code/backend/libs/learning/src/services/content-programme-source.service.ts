/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/content-programme-source.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-10
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind service
 */
import type { ProgrammePart, ProgrammeStage } from '../interfaces/programme-definition.interface.js';
import { isPublishedProgramme } from '../ports/programme-source.port.js';
import type { ProgrammeSourceInput, ProgrammeSourcePort, PublishedProgramme } from '../ports/programme-source.port.js';

/** One stage as the content epic publishes it (StageReader.listForTenant of EPIC-CNT-01). */
export interface PublishedStage {
  readonly stageId: string;
  readonly name: string;
  readonly order: number;
  readonly minutes?: number;
  readonly hidden: boolean;
}

/** One published lesson of a stage (PublishedLessonReader.listPublished of EPIC-CNT-01); only the fields the programme needs. */
export interface PublishedLesson {
  readonly lessonId: string;
  readonly stageId: string;
  readonly name: string;
  readonly order: number;
}

/** The door to the published stages of the tenant; the owner epic gives the real class. */
export interface StageReaderPort {
  listForTenant(input: ProgrammeSourceInput): Promise<{ readonly version: number; readonly stages: readonly PublishedStage[] }>;
}

/** The door to the published lessons of the tenant; the owner epic gives the real class. */
export interface PublishedLessonReaderPort {
  listPublished(input: ProgrammeSourceInput): Promise<readonly PublishedLesson[]>;
}

export interface ContentProgrammeSourceDeps {
  readonly stages: StageReaderPort;
  readonly lessons: PublishedLessonReaderPort;
}

const byOrder = <T extends { readonly order: number }>(a: T, b: T): number => a.order - b.order;

/**
 * Class RTM: ST-CUS03-001-BE-10 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ContentProgrammeSource
 * In plain words: The real class behind ProgrammeSourcePort: it reads the published stages and the published lessons of the content epic for the tenant and returns the
 * stages in order with their lessons and the published version, nothing else (no lesson text, picture or file address). A failure of either door is not hidden here:
 * the programme service fails closed on it.
 * @dependencies StageReaderPort.listForTenant, PublishedLessonReaderPort.listPublished (EPIC-CNT-01, not built: stand-ins in tests)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContentProgrammeSource implements ProgrammeSourcePort {
  constructor(private readonly deps: ContentProgrammeSourceDeps) {}

  async readPublished(input: ProgrammeSourceInput): Promise<PublishedProgramme> {
    if (typeof input?.tenantId !== 'string' || input.tenantId.trim() === '') throw new Error('ContentProgrammeSource.readPublished: a tenant is needed');
    const [published, lessons] = await Promise.all([this.deps.stages.listForTenant(input), this.deps.lessons.listPublished(input)]);
    const stages: ProgrammeStage[] = [...published.stages].sort(byOrder).map((s) => ({
      stageId: s.stageId,
      name: s.name,
      order: s.order,
      ...(s.minutes !== undefined ? { minutes: s.minutes } : {}),
      hidden: s.hidden,
      parts: lessons.filter((l) => l.stageId === s.stageId).sort(byOrder).map((l): ProgrammePart => ({ partId: l.lessonId, name: l.name, order: l.order })),
    }));
    const answer: PublishedProgramme = { version: published.version, stages };
    if (!isPublishedProgramme(answer)) throw new Error('ContentProgrammeSource.readPublished: the published programme is not as the contract says');
    return answer;
  }
}
