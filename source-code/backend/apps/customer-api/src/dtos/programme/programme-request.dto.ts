/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/programme-request.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-02
 * @story US-CUS03-001
 * @contract API-PRG-01
 * @slice 1  @action new  @kind dto
 */
import { Field, StrictValidationPipe } from '@libs/core';
import type { PipeSchemas } from '@libs/core';

/** The If-None-Match header, checked like a query value. */
class IfNoneMatchHeader {
  @Field({ type: 'string', min: 1, max: 300, pattern: /^[A-Za-z0-9"/,\s*_=+-]+$/, optional: true })
  ifNoneMatch?: string;
}

/**
 * Class RTM: ST-CUS03-001-BE-02 | US-CUS03-001 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class ProgrammeRequestDto
 * In plain words: Names and checks the input of API-PRG-01 (GET the programme). The route has no query and no body, so the query schema is empty and any field is refused
 * before any work starts; the one input is the If-None-Match header (the tag of the version the screen already holds), checked as plain characters so that markup and line
 * breaks never reach a header or a log line.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeRequestDto {
  ifNoneMatch?: string;

  /** The schema of the query of the route: none is accepted. */
  static readonly schemas: PipeSchemas = Object.freeze({ query: Object.freeze({}) } as const) as PipeSchemas;

  /** The schema of the header value (checked as a plain value; the pipe has no header kind). */
  static readonly headerSchemas: PipeSchemas = Object.freeze({ query: IfNoneMatchHeader });

  private static readonly headerPipe = new StrictValidationPipe(ProgrammeRequestDto.headerSchemas);

  /** Reads If-None-Match from the request headers (any case, first value of a list) and returns a clean value or none; any other header is ignored. */
  static fromHeaders(headers: Readonly<Record<string, unknown>>): { ifNoneMatch?: string } {
    const key = Object.keys(headers ?? {}).find((k) => k.toLowerCase() === 'if-none-match');
    if (key === undefined) return {};
    const raw = Array.isArray(headers[key]) ? (headers[key] as unknown[])[0] : headers[key];
    return ProgrammeRequestDto.headerPipe.transform({ ifNoneMatch: raw }, { type: 'query' }) as { ifNoneMatch?: string };
  }
}
