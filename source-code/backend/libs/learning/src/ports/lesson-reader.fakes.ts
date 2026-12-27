/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/lesson-reader.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-005-BE-07
 * @story US-CUS02-005
 * @contract none (test)
 * @slice 5  @action new  @kind fake
 */

import { isLessonView } from './lesson-reader.port.js';
import type { LessonFindInput, LessonReaderPort, LessonView } from './lesson-reader.port.js';

/**
 * Class RTM: ST-CUS02-005-BE-07 | US-CUS02-005 | none (test) | criteria none of its own (platform controls apply)
 * @class InMemoryLessonReader
 * In plain words: A stand-in for LessonReaderPort, used by tests until the owner epic gives the real class. It holds the lessons given to `seed` for each tenant and
 * answers nothing for anything else (an unknown lesson, a lesson of another tenant). `failNext` makes the next call fail once.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryLessonReader implements LessonReaderPort {
  private readonly held = new Map<string, readonly LessonView[]>();
  private failure: Error | undefined;

  /** Fills the stand-in: the lessons of one tenant (what was held for that tenant is replaced); a lesson that is not as the contract says is refused. */
  seed(tenantId: string, lessons: readonly LessonView[]): void {
    if (!lessons.every(isLessonView)) throw new Error('InMemoryLessonReader.seed: a lesson is not as the contract says');
    this.held.set(tenantId, lessons.map((l) => ({ ...l })));
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  async find(input: LessonFindInput): Promise<LessonView | undefined> {
    if (this.failure) {
      const error = this.failure;
      this.failure = undefined;
      throw error;
    }
    const found = (this.held.get(input.tenantId) ?? []).find((l) => l.lessonId === input.lessonId);
    return found ? { ...found } : undefined;
  }
}
