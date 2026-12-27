/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/vehicle-model.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-005-BE-01
 * @story US-CUS03-005
 * @contract API-PRG-05
 * @slice 5  @action new  @kind controller
 */

/**
 * Class RTM: ST-CUS03-005-BE-01 | US-CUS03-005 | API-PRG-05 | criteria none of its own (platform controls apply)
 * @class VehicleModelController
 * @owasp A04 AC-SEC-CUS-07-03
 * Control (A04): A page size or filter that is not allowed is refused [Reuse SortFilterWhitelist, RequestLimitsPolicy (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PRG-05. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies VehicleModelCatalogue.list (ST-CUS03-005-BE-05); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
import { Controller, Get, HttpCode, Inject, Query, Req } from '@nestjs/common';
import { StrictValidationPipe } from '@libs/core';
import { VehicleModelCatalogue } from '@libs/learning';
import { RateLimit, RequirePermission } from '@libs/security';
import { VehicleModelQueryDto } from '../../dtos/programme/vehicle-model-query.dto.js';
import { VehicleModelTransformer } from '../../transformer/vehicle-model.transformer.js';
import type { VehicleModelResponse } from '../../transformer/vehicle-model.transformer.js';

export const VEHICLE_MODEL_RATE = { name: 'customer-vehicle-model-read', limit: 60, windowSeconds: 60 } as const;

export const VEHICLE_MODEL_READ_PERMISSION = 'customer.vehicle-model.read';

interface CallerRequest {
  readonly caller?: { readonly userId?: string; readonly tenantId?: string };
}

@Controller('api/customer/v1/programme')
export class VehicleModelController {
  constructor(
    @Inject(VehicleModelCatalogue) private readonly catalogue: Pick<VehicleModelCatalogue, 'list'>,
    @Inject(VehicleModelTransformer) private readonly out: Pick<VehicleModelTransformer, 'toResponse'>,
  ) {}

  /**
   * @story US-CUS03-005  @contract API-PRG-05  @subtask ST-CUS03-005-BE-01
   * In plain words: signed-in route: the guards run first, the query is checked (a page size above 100, a search above 50 characters or a field that is not listed is refused 422), one call lists the models of the tenant of the session and the transformer answers.
   * @dependencies VehicleModelCatalogue.list (ST-CUS03-005-BE-05); VehicleModelTransformer.toResponse (ST-CUS03-005-BE-04)
   */
  @RateLimit(VEHICLE_MODEL_RATE)
  @RequirePermission(VEHICLE_MODEL_READ_PERMISSION)
  @HttpCode(200)
  @Get('vehicle-models')
  async list(@Query(new StrictValidationPipe(VehicleModelQueryDto.schemas)) query: VehicleModelQueryDto, @Req() request: CallerRequest): Promise<VehicleModelResponse> {
    const page = await this.catalogue.list({ tenantId: request.caller?.tenantId ?? '', ...(query.limit === undefined ? {} : { limit: query.limit }), ...(query.cursor === undefined ? {} : { cursor: query.cursor }), ...(query.search === undefined ? {} : { search: query.search }) });
    return this.out.toResponse(page);
  }
}
