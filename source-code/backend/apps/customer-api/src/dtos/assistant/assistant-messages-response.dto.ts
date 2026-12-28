/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-006-BE-02
 * @story US-CUS04-006
 * @contract API-AST-06
 * @slice 6  @action new  @kind dto
 */

export interface AssistantMessagesData {
  readonly messages: ReadonlyArray<{ readonly key: string; readonly en?: string; readonly hi?: string }>;
  readonly waitSeconds: { readonly think: number; readonly still: number; readonly slow: number; readonly apologise: number };
  readonly offerWrittenAnswer: boolean;
  readonly contact: { readonly label: string | null; readonly address: string | null };
}

type Check = (v: unknown) => boolean;
const wording: Check = (v) => typeof v === 'string' && v.trim() !== '';
const count: Check = (v) => typeof v === 'number' && Number.isInteger(v) && v > 0;
const orNull: Check = (v) => v === null || typeof v === 'string';
const object = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const exactly = (shape: Readonly<Record<string, Check>>): Check => (v) =>
  object(v) && Object.keys(v).length === Object.keys(shape).length && Object.entries(shape).every(([k, ok]) => k in v && ok(v[k]));
/** One message: its key and at least one language, nothing else. */
const message: Check = (v) =>
  object(v) && wording(v.key) && Object.keys(v).length >= 2 && Object.entries(v).every(([k, value]) => (k === 'key' || k === 'en' || k === 'hi') && wording(value));

/**
 * Class RTM: ST-CUS04-006-BE-02 | US-CUS04-006 | API-AST-06 | criteria none of its own (platform controls apply)
 * @class AssistantMessagesResponseDto
 * In plain words: Names and checks the fields of API-AST-06. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantMessagesResponseDto {
  static readonly FIELDS: readonly string[] = Object.freeze(['messages', 'waitSeconds', 'offerWrittenAnswer', 'contact']);
  static readonly MESSAGE_FIELDS: readonly string[] = Object.freeze(['key', 'en', 'hi']);
  static readonly WAIT_FIELDS: readonly string[] = Object.freeze(['think', 'still', 'slow', 'apologise']);
  static readonly CONTACT_FIELDS: readonly string[] = Object.freeze(['label', 'address']);

  private static readonly SHAPE = exactly({
    messages: (v) => Array.isArray(v) && v.every(message),
    waitSeconds: exactly({ think: count, still: count, slow: count, apologise: count }),
    offerWrittenAnswer: (v) => typeof v === 'boolean',
    contact: exactly({ label: orNull, address: orNull }),
  });

  static matches(v: unknown): v is AssistantMessagesData {
    return AssistantMessagesResponseDto.SHAPE(v);
  }
}
