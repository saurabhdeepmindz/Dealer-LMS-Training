/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-text-response.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-003-BE-03
 * @story US-CUS04-003
 * @contract API-AST-03
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS04-003-BE-03 | US-CUS04-003 | API-AST-03 | criteria none of its own (platform controls apply)
 * @class AskTextResponseDto
 * In plain words: Names and checks the fields of API-AST-03. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface AskData {
  readonly kind: string;
  readonly text: string;
  readonly label: string | null;
  readonly videoAddress: string | null;
  readonly messageKey: string | null;
  readonly suggestions?: ReadonlyArray<{ readonly chipId: string; readonly text: string }>;
}

export class AskTextResponseDto {
  static readonly FIELDS = ['kind', 'text', 'label', 'videoAddress', 'messageKey', 'suggestions'] as const;
  static readonly SUGGESTION_FIELDS = ['chipId', 'text'] as const;

  static matches(value: unknown): value is AskData {
    const v = (value ?? {}) as Record<string, unknown>;
    const textOrNull = (x: unknown): boolean => x === null || typeof x === 'string';
    return typeof v.kind === 'string' && typeof v.text === 'string' && textOrNull(v.label) && textOrNull(v.videoAddress) && textOrNull(v.messageKey);
  }
}
