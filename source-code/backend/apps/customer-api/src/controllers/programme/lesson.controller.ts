/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/lesson.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-01
 * @story US-CUS03-003
 * @contract API-PRG-03
 * @slice 3  @action new  @kind controller
 */
import { Controller, Get, HttpCode, Inject, Param, Query, Req } from '@nestjs/common';
import { StrictValidationPipe } from '@libs/core';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { LessonQueryDto } from '../../dtos/programme/lesson-query.dto.js';
import { LessonOpenService } from '../../services/lesson-open.service.js';
import { LessonTransformer } from '../../transformer/lesson.transformer.js';
import type { LessonResponse } from '../../transformer/lesson.transformer.js';

/**
 * Class RTM: ST-CUS03-003-BE-01 | US-CUS03-003 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class LessonController
 * @owasp A01 AC-SEC-CUS-06-01
 * Control (A01): A lesson of a stage that is not open, or of another tenant, gives no tip content [Reuse RouteGuard, StageUnlockPolicy (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PRG-03. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies LessonOpenService.open (ST-CUS03-003-BE-05); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); NoStore (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export const LESSON_RATE = { name: 'customer-lesson-read', limit: 120, windowSeconds: 60 } as const;

/** The right of a signed-in customer to open a lesson (a suggested name, see the DECISIONS-LOG). */
export const LESSON_READ_PERMISSION = 'customer.lesson.read';

interface CallerRequest {
  readonly caller?: { readonly userId?: string; readonly tenantId?: string };
}

@Controller('api/customer/v1/programme')
export class LessonController {
  constructor(
    @Inject(LessonOpenService) private readonly lessons: Pick<LessonOpenService, 'open'>,
    @Inject(LessonTransformer) private readonly out: Pick<LessonTransformer, 'toResponse'>,
  ) {}

  /**
   * @story US-CUS03-003  @contract API-PRG-03  @subtask ST-CUS03-003-BE-01
   * In plain words: signed-in route: the guards run first, the lesson id, language and model id are checked (422 naming the field), one call opens the lesson for the customer and tenant of the session and the transformer answers; the answer holds tip states, so it is not cacheable.
   * @dependencies LessonOpenService.open (ST-CUS03-003-BE-05); LessonTransformer.toResponse (ST-CUS03-003-BE-04)
   */
  @RateLimit(LESSON_RATE)
  @RequirePermission(LESSON_READ_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Get('lessons/:lessonId')
  async getLesson(
    @Param('lessonId', new StrictValidationPipe(LessonQueryDto.paramSchemas)) lessonId: string,
    @Query(new StrictValidationPipe(LessonQueryDto.schemas)) query: LessonQueryDto,
    @Req() request: CallerRequest,
  ): Promise<LessonResponse> {
    const opened = await this.lessons.open({ tenantId: request.caller?.tenantId ?? '', customerId: request.caller?.userId ?? '', lessonId, ...(query.language === undefined ? {} : { language: query.language }), ...(query.modelId === undefined ? {} : { modelId: query.modelId }) });
    return this.out.toResponse(opened);
  }
}
