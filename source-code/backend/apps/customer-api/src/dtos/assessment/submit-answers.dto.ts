/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-02
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/** The body as the pipe gives it: a skip is an answer with no option. */
export interface SubmitAnswersBody {
  readonly answers: readonly { readonly questionId: string; readonly option?: 1 | 2 | 3 }[];
}

/**
 * Class RTM: ST-CUS06-005-BE-02 | US-CUS06-005 | none | criteria AC-SEC-CUS-13-04
 * @class SubmitAnswersDto
 * @owasp A03 AC-SEC-CUS-13-04
 * Control (A03): A submit that lists a questionId not in the attempt, or an option outside 1 to 3 - when it is sent : it is refused and nothing is scored. [Reuse StrictValidationPipe (LLD-EPIC-PLT-01)]
 * In plain words: The shape of a submit: the attempt id of the path, the Idempotency-Key header and the list of answers (question id and an option of 1 to 3; no option is a skip). An unknown field is refused. Whether the questions belong to the attempt, and appear once, is checked inside the submit transaction; this class checks the shape only.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SubmitAnswersDto {
  answers!: SubmitAnswersBody['answers'];

  static readonly schemas: PipeSchemas = Object.freeze({
    body: Object.freeze({
      answers: {
        type: 'array',
        max: 100,
        items: {
          type: 'object',
          fields: Object.freeze({
            questionId: { type: 'string', min: 1, max: 64, pattern: /^[A-Za-z0-9_-]+$/ },
            option: { type: 'integer', min: 1, max: 3, optional: true },
          }),
        },
      },
    }),
  } as const) as PipeSchemas;

  static readonly paramSchemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ attemptId: { type: 'string', max: 36, format: 'uuid' } }),
  } as const) as PipeSchemas;

  static readonly keySchemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ idempotencyKey: { type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }),
  } as const) as PipeSchemas;

  /** The body for the submit service: an answer with no option becomes a skip (null). */
  static toSubmitBody(body: SubmitAnswersBody): { answers: { questionId: string; option: 1 | 2 | 3 | null }[] } {
    return { answers: body.answers.map((a) => ({ questionId: a.questionId, option: a.option ?? null })) };
  }
}
