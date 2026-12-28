/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/scoring.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-04
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind service
 */
import type { QuestionReaderPort, QuestionRef } from '../ports/question-reader.port.js';
import type { QuizAnswerRow } from '../models/quiz-answer.model.js';

/** The score of one attempt: correct, wrong (chosen but not the key) and skipped (no option) add up to the total. */
export interface Score {
  readonly correct: number;
  readonly wrong: number;
  readonly skipped: number;
  readonly total: number;
  /** The questions answered wrong or skipped, as references only (no key), for the lessons to look at again. */
  readonly missed: readonly QuestionRef[];
}

/** The part of a stored answer the scoring reads. */
export type ScoredAnswer = Pick<QuizAnswerRow, 'question_id' | 'question_version' | 'option_chosen'> & Partial<Pick<QuizAnswerRow, 'skipped' | 'number'>>;

/**
 * Class RTM: ST-CUS06-005-BE-04 | US-CUS06-005 | none | criteria AC-SEC-CUS-06-X-04
 * @class ScoringService
 * In plain words: Works out the score on the server from the stored answers and the keys of the question bank. The only place the right option is read. A skipped or empty answer is never correct. Only the stored answers count: nothing sent by a device can change the score. It does not write the result; QuizAttemptRepository.markSubmitted does, once.
 * @dependencies QuestionReaderPort.keysFor (ST-CUS06-005-BE-06); QuizAttemptRepository.markSubmitted (ST-CUS06-007-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoringService {
  constructor(private readonly questions: Pick<QuestionReaderPort, 'keysFor'>) {}

  async score(tenantId: string, answers: readonly ScoredAnswer[]): Promise<Score> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('ScoringService.score: a tenant is needed');
    if (answers.length === 0) throw new Error('ScoringService.score: there are no answers to score');
    const keys = await this.questions.keysFor(tenantId, answers.map((a) => ({ questionId: a.question_id, version: a.question_version })));
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const missed: QuestionRef[] = [];
    for (const a of answers) {
      const key = keys.find((k) => k.questionId === a.question_id && k.version === a.question_version);
      if (!key) throw new Error('ScoringService.score: the question bank gave no key for a question of the attempt');
      const ref = { questionId: a.question_id, version: a.question_version };
      if (a.option_chosen === null || a.option_chosen === undefined) {
        skipped++;
        missed.push(ref);
      } else if (a.option_chosen === key.rightOption) correct++;
      else {
        wrong++;
        missed.push(ref);
      }
    }
    return { correct, wrong, skipped, total: answers.length, missed };
  }
}
