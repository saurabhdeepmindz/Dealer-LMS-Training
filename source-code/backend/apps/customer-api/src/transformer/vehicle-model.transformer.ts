/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/vehicle-model.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-005-BE-04
 * @story US-CUS03-005
 * @contract API-PRG-05
 * @slice 5  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS03-005-BE-04 | US-CUS03-005 | API-PRG-05 | criteria none of its own (platform controls apply)
 * @class VehicleModelTransformer
 * @owasp A02 AC-SEC-CUS-07-02
 * Control (A02): Only the model is returned or logged, no other personal field [Reuse ResponseMapper, LogMasker (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-PRG-05 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
import { LogMasker } from '@libs/common';
import { ResponseMapper } from '@libs/core';
import type { VehicleModelPage } from '@libs/learning';
import { VehicleModelResponseDto } from '../dtos/programme/vehicle-model-response.dto.js';
import type { VehicleModelResponseData } from '../dtos/programme/vehicle-model-response.dto.js';

export interface VehicleModelResponse {
  readonly data: VehicleModelResponseData;
}

export class VehicleModelTransformer {
  constructor(
    private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper(),
    private readonly masker: Pick<LogMasker, 'mask'> = new LogMasker(),
  ) {}

  /** The answer of API-PRG-05: the models (id, name, covered flag) and the next cursor; every other field of the input is left out, and a page that is not as the contract says is refused. */
  toResponse(page: VehicleModelPage): VehicleModelResponse {
    if (typeof page !== 'object' || page === null || !Array.isArray(page.models)) throw new Error('VehicleModelTransformer: the page is not as the contract says');
    const models = page.models.map((m) => this.mapper.map(m as unknown as Record<string, unknown>, VehicleModelResponseDto.MODEL_FIELDS));
    const data = { models, nextCursor: page.nextCursor === undefined ? undefined : page.nextCursor } as unknown as VehicleModelResponseData;
    if (!VehicleModelResponseDto.matches(data)) throw new Error('VehicleModelTransformer: the answer is not as the contract says');
    return { data };
  }

  /** The log line of a list call: the event, how many models and their ids. No name, cursor or personal field is ever put in it, and the line goes through the log masker. */
  toLog(page: VehicleModelPage, _context?: unknown): { event: string; count: number; modelIds: string[] } {
    const ids = page.models.map((m) => m.modelId);
    return this.masker.mask({ event: 'vehicle_models_listed', count: ids.length, modelIds: ids }) as { event: string; count: number; modelIds: string[] };
  }
}
