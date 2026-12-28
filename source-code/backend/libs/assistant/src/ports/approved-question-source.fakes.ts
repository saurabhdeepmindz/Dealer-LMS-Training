/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/approved-question-source.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-11
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind fake
 */

import type { ApprovedQuestionSourcePort, FirstChosenQuestions, QuestionPage, QuestionPageInput, SuggestedQuestion } from './approved-question-source.port.js';
import type { AssistantLanguage } from './assistant-settings.port.js';

/** A question as a test seeds it. Only a published one with a video is ever given out. */
export interface SeededApprovedQuestion {
  readonly chipId: string;
  readonly language: AssistantLanguage;
  readonly text: string;
  readonly topic: string;
  readonly published: boolean;
  readonly hasVideo: boolean;
  /** Set when the tenant chose it for the first buttons. */
  readonly chosenOrder?: number;
}

const view = (q: SeededApprovedQuestion): SuggestedQuestion => ({ chipId: q.chipId, text: q.text, topic: q.topic });

/**
 * Class RTM: ST-CUS04-001-BE-11 | US-CUS04-001 | none | criteria none of its own (platform controls apply)
 * @class InMemoryApprovedQuestions
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryApprovedQuestions implements ApprovedQuestionSourcePort {
  private readonly held = new Map<string, SeededApprovedQuestion[]>();
  private next: Error | undefined;

  seed(tenantId: string, questions: readonly SeededApprovedQuestion[]): void {
    this.held.set(tenantId, questions.map((q) => ({ ...q })));
  }

  /** Makes the next read fail once. */
  failNext(error: Error): void {
    this.next = error;
  }

  async firstChosen(tenantId: string, language: AssistantLanguage, max: number): Promise<FirstChosenQuestions> {
    const all = this.shown(tenantId, language);
    const chosen = all.filter((q) => q.chosenOrder !== undefined).sort((a, b) => (a.chosenOrder ?? 0) - (b.chosenOrder ?? 0));
    return { items: chosen.slice(0, max).map(view), total: all.length };
  }

  async page(input: QuestionPageInput): Promise<QuestionPage> {
    const all = this.shown(input.tenantId, input.language);
    const out = new Set(input.excludeChipIds ?? []);
    const search = (input.search ?? '').toLocaleLowerCase();
    const found = all.filter((q) => !out.has(q.chipId) && q.text.toLocaleLowerCase().includes(search) && (input.topic === undefined || q.topic === input.topic));
    const from = Number(input.cursor ?? 0);
    const items = found.slice(from, from + input.limit).map(view);
    const end = from + items.length;
    return { items, nextCursor: end < found.length ? String(end) : null, total: found.length, topics: [...new Set(all.map((q) => q.topic))].sort() };
  }

  private shown(tenantId: string, language: AssistantLanguage): SeededApprovedQuestion[] {
    const failure = this.next;
    this.next = undefined;
    if (failure) throw failure;
    return (this.held.get(tenantId) ?? []).filter((q) => q.published && q.hasVideo && q.language === language);
  }
}
