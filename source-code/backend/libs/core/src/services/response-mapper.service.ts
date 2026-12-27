/**
 * @file    response-mapper.service.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/response-mapper.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-04
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ResponseMapper: map. Nothing sensitive in answers and logs, no failure detail. In plain words: Every transformer of an app calls map(entity, shape).
 */

import { LogMasker, SensitiveFieldList } from '@libs/common';

/** the fields of the answer: a list of names, or a map of answer name to record name */
export type ResponseShape = readonly string[] | Readonly<Record<string, string>>;

/**
 * ResponseMapper: map. Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Every transformer of an app calls map(entity, shape). Only the fields of the shape leave; a sensitive field is left out (a mobile number keeps its last four digits).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-04
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-04
 * @contract none
 * @ac       AC-US-PLT01-011-01
 * @owasp A02 AC-SEC-PLT-10
 * @dependencies LogMasker, SensitiveFieldList
 */
export class ResponseMapper {
  private readonly masker = new LogMasker();

  /**
   * ResponseMapper.map: Sensitive fields masked or left out of responses and logs
   * In plain words: builds the answer of one record from the shape, without sensitive fields.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-04
   * @contract none
   * @ac       AC-US-PLT01-011-01
   */
  map(entity: Record<string, unknown>, shape: ResponseShape): Record<string, unknown> {
    const pairs: Array<[string, string]> = Array.isArray(shape)
      ? (shape as readonly string[]).map((n): [string, string] => [n, n])
      : Object.entries(shape as Record<string, string>);
    const out: Record<string, unknown> = {};
    for (const [outName, sourceName] of pairs) {
      if (!(sourceName in entity)) continue;
      const value = this.clean(sourceName, this.clean(outName, entity[sourceName]));
      if (value !== undefined) out[outName] = value;
    }
    return out;
  }

  /**
   * ResponseMapper.mapList: the same as map for every record of a list.
   * In plain words: builds the answer of a list of records.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-04
   * @contract none
   * @ac       AC-US-PLT01-011-01
   */
  mapList(entities: ReadonlyArray<Record<string, unknown>>, shape: ResponseShape): Array<Record<string, unknown>> {
    return entities.map((entity) => this.map(entity, shape));
  }

  /** undefined means "leave the field out" */
  private clean(name: string, value: unknown): unknown {
    const key = name.toLowerCase().replace(/[_-]/g, '');
    if (SensitiveFieldList.includes(key)) {
      if (key !== 'mobilenumber' && key !== 'phone') return undefined;
      return (this.masker.mask({ [key]: value }) as Record<string, unknown>)[key];
    }
    if (Array.isArray(value)) return value.map((item) => this.clean(name, item));
    if (value === null || typeof value !== 'object' || value instanceof Date) return value;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      const cleaned = this.clean(k, v);
      if (cleaned !== undefined) out[k] = cleaned;
    }
    return out;
  }
}
