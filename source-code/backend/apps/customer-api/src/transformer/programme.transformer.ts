/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/programme.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-04
 * @story US-CUS03-001
 * @contract API-PRG-01
 * @slice 1  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import { isProgrammeDefinition } from '@libs/learning';
import type { ProgrammeDefinition, ProgrammePart } from '@libs/learning';
import { ProgrammeResponseDto } from '../dtos/programme/programme-response.dto.js';
import type { ProgrammeResponseData } from '../dtos/programme/programme-response.dto.js';

/** The answer of API-PRG-01: the programme inside `data`. */
export interface ProgrammeResponse {
  readonly data: ProgrammeResponseData;
}

/**
 * Class RTM: ST-CUS03-001-BE-04 | US-CUS03-001 | API-PRG-01 | criteria AC-SEC-CUS-03-X-03
 * @class ProgrammeTransformer
 * @owasp A01 AC-SEC-CUS-03-X-03
 * Control (A01): The cached programme holds no customer state [Reuse ResponseMapper.map (LLD-EPIC-PLT-01)]
 * In plain words: Maps the programme to the answer of API-PRG-01 with the platform response mapper so that only the stage id, name, order, minutes, hidden flag and parts
 * leave the server. The programme is the same for every customer of the tenant and is cached by version and ETag, so it holds no customer state, secret or personal field.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  toResponse(definition: ProgrammeDefinition): ProgrammeResponse {
    if (typeof definition !== 'object' || definition === null || typeof definition.stages?.map !== 'function' || !isProgrammeDefinition(this.pick(definition))) {
      throw new Error('ProgrammeTransformer: the programme is missing a field or holds an invalid one');
    }
    const stages = definition.stages.map((s) => ({
      ...this.mapper.map(s as unknown as Record<string, unknown>, ProgrammeResponseDto.STAGE_FIELDS),
      parts: s.parts.map((p) => this.mapper.map(p as unknown as Record<string, unknown>, ProgrammeResponseDto.PART_FIELDS)),
    }));
    const top = this.mapper.map({ ...definition, stages } as unknown as Record<string, unknown>, ProgrammeResponseDto.FIELDS);
    const data = { ...top, stages } as unknown as ProgrammeResponseData;
    if (!ProgrammeResponseDto.matches(data)) throw new Error('ProgrammeTransformer: the answer is not as the contract says');
    return { data };
  }

  /** The fields of the programme only, so that the check runs on what would leave and not on what came in. */
  private pick(d: ProgrammeDefinition): unknown {
    return {
      version: d.version,
      unlockInOrder: d.unlockInOrder,
      modules: d.modules,
      stages: d.stages.map((s) => ({ stageId: s?.stageId, name: s?.name, order: s?.order, ...(s?.minutes !== undefined ? { minutes: s.minutes } : {}), hidden: s?.hidden, parts: (s?.parts ?? []).map((p: ProgrammePart) => ({ partId: p?.partId, name: p?.name, order: p?.order })) })),
    };
  }
}
