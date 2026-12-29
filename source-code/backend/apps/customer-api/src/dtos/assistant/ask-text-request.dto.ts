/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-text-request.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-003-BE-02
 * @story US-CUS04-003
 * @contract API-AST-03
 * @slice 3  @action new  @kind dto
 */

import { Field } from '@libs/core';
import type { PipeSchemas } from '@libs/core';
import { IdempotencyKeyParams } from '../common/idempotency-key-params.dto.js';

/**
 * Class RTM: ST-CUS04-003-BE-02 | US-CUS04-003 | API-AST-03 | criteria none of its own (platform controls apply)
 * @class AskTextRequestDto
 * In plain words: Names and checks the fields of API-AST-03. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AskTextRequestDto {
  @Field({ type: 'string', max: 2000, multiline: true })
  text!: string;
  @Field({ type: 'enum', values: ['en', 'hi'] })
  language!: 'en' | 'hi';
  @Field({ type: 'string', max: 64, pattern: /^[A-Za-z0-9_-]+$/, optional: true })
  chipId?: string | null;

  /** The tenant's own limit is checked by the service; this is the hard ceiling of the input. */
  static readonly schemas: PipeSchemas = Object.freeze({ body: AskTextRequestDto });

  /** The Idempotency-Key header of the call. */
  static readonly keySchemas: PipeSchemas = Object.freeze({ param: IdempotencyKeyParams });

  /** A chipId of null means that no suggested question was tapped. */
  static withoutNullChip(body: unknown): unknown {
    if (typeof body !== 'object' || body === null || (body as { chipId?: unknown }).chipId !== null) return body;
    const { chipId: _none, ...rest } = body as Record<string, unknown>;
    return rest;
  }
}
