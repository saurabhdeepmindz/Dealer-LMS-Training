/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/unanswered-question.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask PLAN-S19-11
 * @story US-CUS04-007
 * @contract none
 * @slice 7
 */

import type { UnansweredQuestion, UnansweredQuestionPort } from './unanswered-question.port.js';

/** In plain words: keeps the records in memory until EPIC-CUS-05 gives the real recorder. */
export class InMemoryUnansweredQuestions implements UnansweredQuestionPort {
  readonly records: UnansweredQuestion[] = [];
  private next: Error | undefined;

  /** Makes the next write fail once. */
  failNext(error: Error): void {
    this.next = error;
  }

  async record(question: UnansweredQuestion): Promise<void> {
    const failure = this.next;
    this.next = undefined;
    if (failure) throw failure;
    this.records.push({ ...question });
  }
}
