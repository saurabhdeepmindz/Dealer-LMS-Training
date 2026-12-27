/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/lesson-source.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-10
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind fake
 */
import { isPublishedLessonContent } from './lesson-source.port.js';
import type { PublishedLessonContent, PublishedLessonInput, PublishedLessonSourcePort } from './lesson-source.port.js';

/**
 * Class RTM: ST-CUS03-003-BE-10 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class InMemoryLessonSource
 * In plain words: A stand-in for PublishedLessonSourcePort, used by tests until the owner epic gives the real class. It holds the lessons given to `seed` for each tenant and answers nothing for anything else (an unknown lesson, a lesson of another tenant). `failNext` makes the next call fail once; `answerNext` gives one chosen answer, so a test can show that a caller refuses a bad answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryLessonSource implements PublishedLessonSourcePort {
  private readonly held = new Map<string, PublishedLessonContent[]>();
  private failure: Error | undefined;
  private next: { readonly found: PublishedLessonContent | undefined } | undefined;

  /** Fills the stand-in with the lessons of one tenant (what was held for that tenant is replaced); a lesson that is not as the contract says, or an id given twice, is refused. */
  seed(tenantId: string, lessons: readonly PublishedLessonContent[]): void {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('InMemoryLessonSource.seed: the tenant is missing');
    if (!lessons.every(isPublishedLessonContent)) throw new Error('InMemoryLessonSource.seed: a lesson is not as the contract says');
    if (new Set(lessons.map((l) => l.lessonId)).size !== lessons.length) throw new Error('InMemoryLessonSource.seed: a lesson id is given twice');
    this.held.set(tenantId, structuredClone([...lessons]));
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  /** The next call gives this answer once, whatever it is. */
  answerNext(answer: { readonly found: PublishedLessonContent | undefined }): void {
    this.next = answer;
  }

  async readPublished(input: PublishedLessonInput): Promise<PublishedLessonContent | undefined> {
    if (this.failure) {
      const error = this.failure;
      this.failure = undefined;
      throw error;
    }
    if (this.next) {
      const { found } = this.next;
      this.next = undefined;
      return found;
    }
    const found = (this.held.get(input.tenantId) ?? []).find((l) => l.lessonId === input.lessonId);
    return found === undefined ? undefined : structuredClone(found);
  }
}
