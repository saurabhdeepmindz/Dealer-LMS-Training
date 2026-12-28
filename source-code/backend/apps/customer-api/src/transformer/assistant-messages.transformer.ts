/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/assistant-messages.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-006-BE-03
 * @story US-CUS04-006
 * @contract API-AST-06
 * @slice 6  @action new  @kind transformer
 */

import { ResponseMapper } from '@libs/core';
import type { AssistantMessages } from '@libs/assistant';
import { AssistantMessagesResponseDto } from '../dtos/assistant/assistant-messages-response.dto.js';
import type { AssistantMessagesData } from '../dtos/assistant/assistant-messages-response.dto.js';

export interface AssistantMessagesResponse {
  readonly data: AssistantMessagesData;
}

type Row = Record<string, unknown>;

/**
 * Class RTM: ST-CUS04-006-BE-03 | US-CUS04-006 | API-AST-06 | criteria none of its own (platform controls apply)
 * @class AssistantMessagesTransformer
 * In plain words: Builds the answer of API-AST-06 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantMessagesTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /** The answer of API-AST-06: only the fields of the design; an input that is not as the design says is refused. */
  toResponse(set: AssistantMessages): AssistantMessagesResponse {
    const d = AssistantMessagesResponseDto;
    const pick = (value: unknown, fields: readonly string[]): Row => this.mapper.map(value as Row, fields) as Row;
    const data = pick(set, d.FIELDS);
    data.messages = set.messages.map((m) => pick(m, d.MESSAGE_FIELDS));
    data.waitSeconds = pick(set.waitSeconds, d.WAIT_FIELDS);
    data.contact = pick(set.contact, d.CONTACT_FIELDS);
    if (!d.matches(data)) throw new Error('AssistantMessagesTransformer: the answer is not as the design says');
    return { data };
  }
}
