/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/assistant-window.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-04
 * @story US-CUS04-001
 * @contract API-AST-01
 * @slice 1  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import type { AssistantWindow } from '@libs/assistant';
import { AssistantWindowResponseDto } from '../dtos/assistant/assistant-window-response.dto.js';
import type { AssistantWindowData } from '../dtos/assistant/assistant-window-response.dto.js';

export interface AssistantWindowResponse {
  readonly data: AssistantWindowData;
}

type Row = Record<string, unknown>;

/**
 * Class RTM: ST-CUS04-001-BE-04 | US-CUS04-001 | API-AST-01 | criteria none of its own (platform controls apply)
 * @class AssistantWindowTransformer
 * In plain words: Builds the answer of API-AST-01 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantWindowTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /** The answer of API-AST-01: only the fields of the design, at every level; an input that is not as the design says is refused. */
  toResponse(window: AssistantWindow): AssistantWindowResponse {
    const d = AssistantWindowResponseDto;
    const pick = (value: unknown, fields: readonly string[]): Row => this.mapper.map(value as Row, fields) as Row;
    const data = pick(window, d.FIELDS);
    data.assistant = pick(window.assistant, d.ASSISTANT_FIELDS);
    data.welcome = pick(window.welcome, ['text', 'language']);
    data.suggested = window.suggested.map((s) => pick(s, ['chipId', 'text']));
    data.limits = pick(window.limits, d.LIMIT_FIELDS);
    if (!d.matches(data)) throw new Error('AssistantWindowTransformer: the answer is not as the design says');
    return { data };
  }
}
