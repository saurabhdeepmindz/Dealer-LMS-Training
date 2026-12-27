/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-source.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-09
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind fake
 */
import type { ProgrammeSourceInput, ProgrammeSourcePort, PublishedProgramme } from './programme-source.port.js';

/**
 * Class RTM: ST-CUS03-001-BE-09 | US-CUS03-001 | none (test) | criteria none of its own (platform controls apply)
 * @class InMemoryProgrammeSource
 * In plain words: A stand-in for ProgrammeSourcePort, used by tests until the content epic gives the real class. It holds the published programme given to `seed` per
 * tenant and answers an empty programme (version 1, no stage) for any other tenant. `failNext` makes the next call fail once; `answerNext` gives one chosen answer, so a
 * test can show that a caller refuses a bad answer.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryProgrammeSource implements ProgrammeSourcePort {
  private readonly held = new Map<string, PublishedProgramme>();
  private failure: Error | undefined;
  private next: { readonly answer: PublishedProgramme } | undefined;

  /** Fills the stand-in with the published programme of one tenant. */
  seed(tenantId: string, programme: PublishedProgramme): void {
    this.held.set(tenantId, structuredClone(programme));
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  /** The next call gives this answer once, whatever it is. */
  answerNext(answer: PublishedProgramme): void {
    this.next = { answer };
  }

  async readPublished(input: ProgrammeSourceInput): Promise<PublishedProgramme> {
    if (this.failure) {
      const error = this.failure;
      this.failure = undefined;
      throw error;
    }
    if (this.next) {
      const { answer } = this.next;
      this.next = undefined;
      return answer;
    }
    return structuredClone(this.held.get(input.tenantId) ?? { version: 1, stages: [] });
  }
}
