/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/question-picker.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-002-BE-03
 * @story US-CUS06-002
 * @contract none
 * @slice 2  @action new  @kind service
 */
import { NotEnoughQuestionsException } from '../errors/not-enough-questions.exception.js';
import type { DrawableQuestion } from '../ports/question-reader.port.js';

/** The platform's secure random: only `bytes` is used. */
export interface RandomBytes {
  bytes(length: number): Buffer;
}

const SPAN = 0x1_0000_0000;

/**
 * Class RTM: ST-CUS06-002-BE-03 | US-CUS06-002 | none | criteria AC-SEC-CUS-12-01
 * @class QuestionPicker
 * In plain words: Chooses the questions of an attempt: shuffles the unseen candidates with the secure random, then the seen ones, takes the number set, never a question twice. When there are fewer candidates than the number set it refuses with NotEnoughQuestionsException.
 * @dependencies SecureRandom.bytes (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionPicker {
  constructor(private readonly random: RandomBytes) {}

  /** Picks `count` questions: unseen first, then seen; the list given is not changed. */
  pick(candidates: readonly DrawableQuestion[], seenIds: readonly string[], count: number): DrawableQuestion[] {
    if (!Number.isInteger(count) || count < 1) throw new RangeError('QuestionPicker.pick: the number of questions must be a whole number of 1 or more');
    const seen = new Set(seenIds);
    const once = new Map<string, DrawableQuestion>();
    for (const c of candidates) if (!once.has(c.questionId)) once.set(c.questionId, c);
    const all = [...once.values()];
    if (all.length < count) throw new NotEnoughQuestionsException(`${all.length} of ${count}`);
    const unseen = this.shuffle(all.filter((q) => !seen.has(q.questionId)));
    const again = this.shuffle(all.filter((q) => seen.has(q.questionId)));
    return [...unseen, ...again].slice(0, count).map((q) => ({ questionId: q.questionId, version: q.version, lessonId: q.lessonId }));
  }

  /** Fisher-Yates over a copy, with an index free of modulo bias. */
  private shuffle<T>(list: readonly T[]): T[] {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) {
      const j = this.below(i + 1);
      [out[i], out[j]] = [out[j] as T, out[i] as T];
    }
    return out;
  }

  private below(limit: number): number {
    const max = SPAN - (SPAN % limit);
    for (;;) {
      const n = this.random.bytes(4).readUInt32BE(0);
      if (n < max) return n % limit;
    }
  }
}
