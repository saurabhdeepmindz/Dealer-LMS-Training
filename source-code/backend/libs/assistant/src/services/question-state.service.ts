/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/question-state.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-003-BE-06
 * @story US-CUS04-003
 * @contract none
 * @slice 3  @action new  @kind service
 */

import type { CachePort } from '@libs/infrastructure';
import { QuestionInProgressException } from '../errors/question-in-progress.exception.js';

/**
 * Class RTM: ST-CUS04-003-BE-06 | US-CUS04-003 | none | criteria none of its own (platform controls apply)
 * @class QuestionStateStore
 * In plain words: Keeps the small per-session question state in the cache: the question in progress and the rude and outside counts. No table, no personal field, removed with the session (LLD section 5).
 * @dependencies CachePort (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05); QuestionInProgressException (ST-CUS04-003-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
/** A question that never finishes frees its place after this; the counters live as long as a session. */
export const IN_PROGRESS_SECONDS = 60;
export const COUNTER_SECONDS = 8 * 60 * 60;

export class QuestionStateStore {
  constructor(private readonly cache: Pick<CachePort, 'incrementWithExpiry' | 'setIfAbsent' | 'delete'>) {}

  async begin(session: string): Promise<void> {
    if (!(await this.cache.setIfAbsent(`ast:busy:${session}`, '1', IN_PROGRESS_SECONDS))) throw new QuestionInProgressException();
  }

  async finish(session: string): Promise<void> {
    await this.cache.delete(`ast:busy:${session}`);
  }

  countOutside(session: string): Promise<number> {
    return this.cache.incrementWithExpiry(`ast:outside:${session}`, COUNTER_SECONDS);
  }

  /** Outside questions are counted in a row: an answered question starts again. */
  async clearOutside(session: string): Promise<void> {
    await this.cache.delete(`ast:outside:${session}`);
  }

  countRude(session: string): Promise<number> {
    return this.cache.incrementWithExpiry(`ast:rude:${session}`, COUNTER_SECONDS);
  }
}
