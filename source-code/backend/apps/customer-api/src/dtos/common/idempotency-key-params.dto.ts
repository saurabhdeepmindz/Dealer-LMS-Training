/**
 * @lld EPIC-PLT-01 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/pipes/strict-validation.pipe.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT01-002-BE-01
 * @story US-PLT01-002
 * @contract none
 * @slice 2  @action new  @kind dto
 */
import { Field } from '@libs/core';

/**
 * IdempotencyKeyParams: the Idempotency-Key header of a write, checked on its own (the controller reads the header and names it
 * idempotencyKey): 16 to 64 plain characters.
 * @fix DEF-PLT-003
 */
export class IdempotencyKeyParams {
  @Field({ type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ })
  idempotencyKey!: string;
}
