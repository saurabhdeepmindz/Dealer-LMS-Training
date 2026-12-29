/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/lesson-query.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-02
 * @story US-CUS03-003
 * @contract API-PRG-03
 * @slice 3  @action new  @kind dto
 */
import { Field } from '@libs/core';
import type { PipeSchemas } from '@libs/core';

/** The lesson id of the path. */
class LessonIdParams {
  @Field({ type: 'string', min: 1, max: 64, pattern: /^[A-Za-z0-9_-]+$/ })
  lessonId!: string;
}

/**
 * Class RTM: ST-CUS03-003-BE-02 | US-CUS03-003 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class LessonQueryDto
 * In plain words: Names and checks the fields of API-PRG-03 (GET /api/customer/v1/programme/lessons/{lessonId}). The lesson id is in the path (plain letters, digits, underscore and dash, up to 64); the query holds the language (en or hi; the customer's saved language when it is not sent) and, only for the Education lesson, the vehicle model id (a suggestion of the contract, TBD-CUS03-03; it must be in the tenant's list, which the service checks). There is no customer, tenant or stage field to send. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonQueryDto {
  @Field({ type: 'enum', values: ['en', 'hi'], optional: true })
  language?: 'en' | 'hi';
  @Field({ type: 'string', min: 1, max: 64, pattern: /^[A-Za-z0-9_-]+$/, optional: true })
  modelId?: string;

  /** The query: the language and the vehicle model id; any other field is refused. */
  static readonly schemas: PipeSchemas = Object.freeze({ query: LessonQueryDto });

  /** The lesson id of the path (the controller reads it and names it lessonId). */
  static readonly paramSchemas: PipeSchemas = Object.freeze({ param: LessonIdParams });
}
