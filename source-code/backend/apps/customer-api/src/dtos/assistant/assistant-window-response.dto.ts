/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-03
 * @story US-CUS04-001
 * @contract API-AST-01
 * @slice 1  @action new  @kind dto
 */

export interface AssistantWindowData {
  readonly assistant: { readonly name: string; readonly pictureAddress: string | null; readonly label: string; readonly isDefaultCharacter: boolean };
  readonly welcome: { readonly text: string; readonly language: 'en' | 'hi' };
  readonly suggested: ReadonlyArray<{ readonly chipId: string; readonly text: string }>;
  readonly suggestedButtons: number;
  readonly moreCount: number;
  readonly limits: { readonly maxChars: number; readonly maxSpeechSeconds: number; readonly voiceMinutes: number; readonly fallbackOn: boolean };
}

type Check = (v: unknown) => boolean;
const text: Check = (v) => typeof v === 'string';
const count: Check = (v) => typeof v === 'number' && Number.isInteger(v) && v >= 0;
const flag: Check = (v) => typeof v === 'boolean';
const exactly = (shape: Readonly<Record<string, Check>>): Check => (v) =>
  typeof v === 'object' && v !== null && !Array.isArray(v) && Object.keys(v).length === Object.keys(shape).length && Object.entries(shape).every(([k, ok]) => k in v && ok((v as Record<string, unknown>)[k]));

/**
 * Class RTM: ST-CUS04-001-BE-03 | US-CUS04-001 | API-AST-01 | criteria none of its own (platform controls apply)
 * @class AssistantWindowResponseDto
 * In plain words: Names and checks the fields of API-AST-01. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantWindowResponseDto {
  static readonly FIELDS: readonly string[] = Object.freeze(['assistant', 'welcome', 'suggested', 'suggestedButtons', 'moreCount', 'limits']);
  static readonly ASSISTANT_FIELDS: readonly string[] = Object.freeze(['name', 'pictureAddress', 'label', 'isDefaultCharacter']);
  static readonly LIMIT_FIELDS: readonly string[] = Object.freeze(['maxChars', 'maxSpeechSeconds', 'voiceMinutes', 'fallbackOn']);

  private static readonly SHAPE = exactly({
    assistant: exactly({ name: text, pictureAddress: (v) => v === null || text(v), label: text, isDefaultCharacter: flag }),
    welcome: exactly({ text, language: (v) => v === 'en' || v === 'hi' }),
    suggested: (v) => Array.isArray(v) && v.every(exactly({ chipId: text, text })),
    suggestedButtons: count,
    moreCount: count,
    limits: exactly({ maxChars: count, maxSpeechSeconds: count, voiceMinutes: count, fallbackOn: flag }),
  });

  static matches(v: unknown): v is AssistantWindowData {
    return AssistantWindowResponseDto.SHAPE(v);
  }
}
