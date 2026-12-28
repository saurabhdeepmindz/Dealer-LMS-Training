/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-002-BE-03
 * @story US-CUS04-002
 * @contract API-AST-02
 * @slice 2  @action new  @kind dto
 */

export interface SuggestedQuestionResponseData {
  readonly data: ReadonlyArray<{ readonly chipId: string; readonly text: string; readonly topic: string }>;
  readonly meta: { readonly nextCursor: string | null; readonly total: number; readonly topics: readonly string[] };
}

const isText = (v: unknown): boolean => typeof v === 'string';
const has = (v: unknown, keys: readonly string[]): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every((k) => k in v);

/**
 * Class RTM: ST-CUS04-002-BE-03 | US-CUS04-002 | API-AST-02 | criteria none of its own (platform controls apply)
 * @class SuggestedQuestionResponseDto
 * In plain words: Names and checks the fields of API-AST-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SuggestedQuestionResponseDto {
  static readonly QUESTION_FIELDS: readonly string[] = Object.freeze(['chipId', 'text', 'topic']);
  static readonly META_FIELDS: readonly string[] = Object.freeze(['nextCursor', 'total', 'topics']);

  static matches(v: unknown): v is SuggestedQuestionResponseData {
    if (!has(v, ['data', 'meta']) || !Array.isArray(v.data) || !has(v.meta, SuggestedQuestionResponseDto.META_FIELDS)) return false;
    const { nextCursor, total, topics } = v.meta;
    if (!(nextCursor === null || isText(nextCursor)) || !Number.isInteger(total) || !Array.isArray(topics) || !topics.every(isText)) return false;
    return v.data.every((q: unknown) => has(q, SuggestedQuestionResponseDto.QUESTION_FIELDS) && Object.values(q).every(isText));
  }
}
