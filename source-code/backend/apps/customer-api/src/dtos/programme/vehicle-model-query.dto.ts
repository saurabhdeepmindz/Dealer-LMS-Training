/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-005-BE-02
 * @story US-CUS03-005
 * @contract API-PRG-05
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS03-005-BE-02 | US-CUS03-005 | API-PRG-05 | criteria none of its own (platform controls apply)
 * @class VehicleModelQueryDto
 * In plain words: Names and checks the query of API-PRG-05: a page size from 1 to 100, a cursor of digits and a search of up to 50 plain characters. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
import type { PipeSchemas } from '@libs/core';

export class VehicleModelQueryDto {
  limit?: number;
  cursor?: string;
  search?: string;

  /** The query of API-PRG-05: a page size from 1 to 100, a cursor of digits and a search of up to 50 plain characters; any other field is refused. */
  static readonly schemas: PipeSchemas = Object.freeze({
    query: Object.freeze({
      limit: { type: 'integer', min: 1, max: 100, optional: true },
      cursor: { type: 'string', min: 1, max: 9, pattern: /^[0-9]+$/, optional: true },
      search: { type: 'string', min: 0, max: 50, pattern: /^[\p{L}\p{N} ._'-]*$/u, optional: true },
    }),
  } as const) as PipeSchemas;
}
