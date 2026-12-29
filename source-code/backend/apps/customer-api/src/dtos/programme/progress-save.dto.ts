/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/dtos/programme/progress-save.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-005-BE-02
 * @story US-CUS02-005
 * @contract API-PRG-04
 * @slice 5  @action new  @kind dto
 */
import { Field } from '@libs/core';
import type { PipeSchemas } from '@libs/core';
import { IdempotencyKeyParams } from '../common/idempotency-key-params.dto.js';

/** The lesson id of the path. */
class LessonIdParams {
  @Field({ type: 'string', min: 1, max: 64, pattern: /^[A-Za-z0-9_-]+$/ })
  lessonId!: string;
}

/**
 * Class RTM: ST-CUS02-005-BE-02 | US-CUS02-005 | API-PRG-04 | criteria AC-SEC-CUS-02-X-03
 * @class ProgressSaveDto
 * @owasp A03 AC-SEC-CUS-02-X-03
 * Control (A03): A save with a wrong type, length or value is refused naming the field and nothing is saved [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of API-PRG-04 (PUT /api/customer/v1/programme/lessons/{lessonId}/progress). The body holds the state (seen, skipped or done)
 * and, if the customer reached one, the tip number; the lesson id is in the path and the Idempotency-Key is a header. There is no customer or tenant identifier to send.
 * Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressSaveDto {
  @Field({ type: 'enum', values: ['seen', 'skipped', 'done'] })
  state!: 'seen' | 'skipped' | 'done';
  @Field({ type: 'integer', min: 0, max: 100000, optional: true })
  tipIndex?: number;

  /** The body: the state, and the tip number if there is one (a whole number from 0). */
  static readonly schemas: PipeSchemas = Object.freeze({ body: ProgressSaveDto });

  /** The lesson id of the path (the controller reads it and names it lessonId). */
  static readonly lessonSchemas: PipeSchemas = Object.freeze({ param: LessonIdParams });

  /** The schema of the Idempotency-Key header, checked on its own (the controller reads the header and names it idempotencyKey). */
  static readonly keySchemas: PipeSchemas = Object.freeze({ param: IdempotencyKeyParams });
}
