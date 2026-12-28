/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/attempt.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-002-BE-04
 * @story US-CUS06-002
 * @contract none
 * @slice 2  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import type { DrawnQuestion } from '@libs/assessment';

/** The question as the transformer takes it: the drawn question, plus the customer's own choice when an attempt is read again. */
export type AttemptQuestionInput = DrawnQuestion & { readonly chosen?: 1 | 2 | 3 | null };

export interface AttemptInput {
  readonly attemptId: string;
  readonly questions: readonly AttemptQuestionInput[];
}

export interface QuestionResponse {
  readonly number: number;
  readonly questionId: string;
  readonly text: string;
  readonly pictureAddress: string | null;
  readonly options: ReadonlyArray<{ readonly position: 1 | 2 | 3; readonly text: string }>;
  readonly chosen?: 1 | 2 | 3 | null;
}

export interface AttemptResponse {
  readonly data: { readonly attemptId: string; readonly questions: readonly QuestionResponse[] };
}

const QUESTION_FIELDS = ['number', 'questionId', 'text', 'pictureAddress', 'options', 'chosen'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const bad = (): Error => new Error('AttemptTransformer: the attempt is missing a field or holds an invalid one');

/**
 * Class RTM: ST-CUS06-002-BE-04 | US-CUS06-002 | none | criteria AC-SEC-CUS-12-01
 * @class AttemptTransformer
 * In plain words: Builds each question as its number, text, picture address and options with their position only. The shape has no field for the right option, the reason or a score, so none can be added by accident. The picture addresses are given by the caller (the file door).
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /** The answer of the start of an attempt. */
  toStartView(started: AttemptInput, addresses: Readonly<Record<string, string>>): AttemptResponse {
    return this.build(started, addresses, false);
  }

  /** The answer of reading an attempt again: the same shape with the customer's own choice on each question. */
  toAttemptView(attempt: AttemptInput, addresses: Readonly<Record<string, string>>): AttemptResponse {
    return this.build(attempt, addresses, true);
  }

  private build(input: AttemptInput, addresses: Readonly<Record<string, string>>, withChoice: boolean): AttemptResponse {
    if (typeof input !== 'object' || input === null || !text(input.attemptId) || !Array.isArray(input.questions)) throw bad();
    const questions = input.questions.map((q) => this.question(q, addresses, withChoice));
    return { data: { attemptId: input.attemptId, questions } };
  }

  private question(q: AttemptQuestionInput, addresses: Readonly<Record<string, string>>, withChoice: boolean): QuestionResponse {
    const options = Array.isArray(q?.options) && q.options.length === 3 && q.options.every(text) ? q.options : undefined;
    if (!text(q?.questionId) || !text(q.text) || !Number.isInteger(q.number) || q.number < 1 || !options) throw bad();
    const picture = q.pictureId ?? null;
    if (picture !== null && !text(addresses[picture])) throw bad();
    if (withChoice && ![1, 2, 3, null].includes(q.chosen as never)) throw bad();
    const clean = {
      number: q.number,
      questionId: q.questionId,
      text: q.text,
      pictureAddress: picture === null ? null : addresses[picture],
      options: options.map((t, i) => ({ position: i + 1, text: t })),
      ...(withChoice ? { chosen: q.chosen } : {}),
    };
    return this.mapper.map(clean, QUESTION_FIELDS) as unknown as QuestionResponse;
  }
}
