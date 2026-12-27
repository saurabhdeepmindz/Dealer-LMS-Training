/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/lesson-reader.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-005-BE-06
 * @story US-CUS02-005
 * @contract API-PRG-04
 * @slice 5  @action new  @kind port
 */

export interface LessonFindInput {
  /** The tenant of the verified session: a lesson of another tenant is never found. */
  readonly tenantId: string;
  /** The lesson the customer saved a step for. */
  readonly lessonId: string;
}

/** What the save needs to know of a lesson: where it sits and how many tips it has (the content stays with the owner epic). */
export interface LessonView {
  readonly lessonId: string;
  readonly stageId: string;
  readonly tipCount: number;
}

/** True when the owner epic gave a lesson in the shape of the contract and nothing more. */
export const isLessonView = (v: unknown): v is LessonView => {
  if (typeof v !== 'object' || v === null) return false;
  const l = v as LessonView;
  const only = Object.keys(l).every((k) => k === 'lessonId' || k === 'stageId' || k === 'tipCount');
  const text = (x: unknown): boolean => typeof x === 'string' && x.trim() !== '';
  return only && text(l.lessonId) && text(l.stageId) && Number.isInteger(l.tipCount) && l.tipCount >= 1;
};

/**
 * Class RTM: ST-CUS02-005-BE-06 | US-CUS02-005 | API-PRG-04 | criteria none of its own (platform controls apply)
 * @class LessonReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by
 * ContentLessonReader of EPIC-CUS-03 (written). `InMemoryLessonReader` is the stand-in until then; `isLessonView` checks what comes back. The save turns an unknown
 * lesson (or one of another tenant) into the standard 404.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface LessonReaderPort {
  /** The lesson of this tenant, or undefined when there is none (unknown, or a lesson of another tenant). */
  find(input: LessonFindInput): Promise<LessonView | undefined>;
}
