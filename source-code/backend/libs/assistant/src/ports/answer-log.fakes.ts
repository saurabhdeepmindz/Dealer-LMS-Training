/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/answer-log.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask PLAN-S19-11
 * @story US-CUS04-007
 * @contract none
 * @slice 7
 */

import type { AnswerLogEntry, AnswerLogPort } from './answer-log.port.js';

/** In plain words: keeps the entries in memory until EPIC-CUS-05 gives the real log. */
export class InMemoryAnswerLog implements AnswerLogPort {
  readonly entries: AnswerLogEntry[] = [];
  private next: Error | undefined;

  /** Makes the next write fail once. */
  failNext(error: Error): void {
    this.next = error;
  }

  async append(entry: AnswerLogEntry): Promise<{ readonly isNew: boolean }> {
    const failure = this.next;
    this.next = undefined;
    if (failure) throw failure;
    if (this.entries.some((e) => e.tenantId === entry.tenantId && e.key === entry.key)) return { isNew: false };
    this.entries.push({ ...entry });
    return { isNew: true };
  }
}
