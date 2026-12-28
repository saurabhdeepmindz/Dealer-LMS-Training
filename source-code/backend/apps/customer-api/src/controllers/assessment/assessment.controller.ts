/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-001-BE-01, ST-CUS06-002-BE-01, ST-CUS06-005-BE-01, ST-CUS06-006-BE-01
 * @story US-CUS06-001, US-CUS06-002, US-CUS06-005, US-CUS06-006
 * @contract API-ASM-01, API-ASM-02, API-ASM-05, API-ASM-06
 * @slice 1  @action extend  @kind controller
 */
import { Body, Controller, Get, Headers, HttpCode, Inject, Param, Post, Query, Req } from '@nestjs/common';
import { AttemptSummaryService, QuizDrawService, ResultService, SubmitAttemptService } from '@libs/assessment';
import type { PictureAddressDoor } from '@libs/assessment';
import { StrictValidationPipe } from '@libs/core';
import type { PipeSchemas } from '@libs/core';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { SubmitAnswersDto } from '../../dtos/assessment/submit-answers.dto.js';
import type { SubmitAnswersBody } from '../../dtos/assessment/submit-answers.dto.js';
import { AttemptSummaryTransformer } from '../../transformer/assessment/attempt-summary.transformer.js';
import type { AttemptSummaryResponse } from '../../transformer/assessment/attempt-summary.transformer.js';
import { AttemptTransformer } from '../../transformer/assessment/attempt.transformer.js';
import type { AttemptResponse } from '../../transformer/assessment/attempt.transformer.js';
import { ResultTransformer } from '../../transformer/assessment/result.transformer.js';
import type { ResultResponse } from '../../transformer/assessment/result.transformer.js';

export const ASSESSMENT_TAKE_PERMISSION = 'assessment.take';

export const ASSESSMENT_SUMMARY_RATE = { name: 'customer-assessment-summary', limit: 60, windowSeconds: 60 } as const;

/** The name the app root gives the door that makes a picture address (the file door). */
export const ASSESSMENT_PICTURE_ADDRESS = 'ASM_PICTURE_ADDRESS';

export const ASSESSMENT_START_RATE = { name: 'customer-assessment-start', limit: 10, windowSeconds: 60 } as const;

export const ASSESSMENT_RESULT_RATE = { name: 'customer-assessment-result', limit: 60, windowSeconds: 60 } as const;

export const ASSESSMENT_SUBMIT_RATE = { name: 'customer-assessment-submit', limit: 20, windowSeconds: 60 } as const;

const PICTURE_SECONDS = 300;

const START_QUERY: PipeSchemas = Object.freeze({ query: Object.freeze({ language: { type: 'enum', values: ['en', 'hi'], optional: true } }) } as const) as PipeSchemas;

interface CallerRequest {
  readonly caller?: { readonly userId?: string; readonly tenantId?: string };
}

/**
 * Class RTM: ST-CUS06-001-BE-01 | US-CUS06-001 | API-ASM-01 | criteria AC-SEC-CUS-12-03
 * @class AssessmentController
 * @owasp A02 AC-SEC-CUS-14-03
 * @owasp A05 AC-SEC-CUS-06-X-07
 * Control (A02): A result - when it is returned : it tells browsers and proxies not to store it. [Reuse NoStoreInterceptor (LLD-EPIC-PLT-01)]
 * Control (A05): Any failure in an assessment call - when the server answers : the body is the standard failure body without stack, query, path or library names. [Reuse StandardErrorFilter (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for the quiz routes (API-ASM-01, 02, 05 and 06). It reads the checked input and the session's tenant and customer, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); StandardErrorFilter (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); AttemptSummaryService.summarise (ST-CUS06-001-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/assessment')
export class AssessmentController {
  constructor(
    @Inject(AttemptSummaryService) private readonly summary: Pick<AttemptSummaryService, 'summarise'>,
    @Inject(AttemptSummaryTransformer) private readonly summaryOut: Pick<AttemptSummaryTransformer, 'toView'>,
    @Inject(QuizDrawService) private readonly draw: Pick<QuizDrawService, 'start'>,
    @Inject(AttemptTransformer) private readonly attemptOut: Pick<AttemptTransformer, 'toStartView'>,
    @Inject(ASSESSMENT_PICTURE_ADDRESS) private readonly pictures: PictureAddressDoor,
    @Inject(SubmitAttemptService) private readonly submitting: Pick<SubmitAttemptService, 'submit'>,
    @Inject(ResultService) private readonly results: Pick<ResultService, 'read'>,
    @Inject(ResultTransformer) private readonly resultOut: Pick<ResultTransformer, 'toView'>,
  ) {}

  /** API-ASM-01: the introduction of the quiz for the signed-in customer. */
  @RateLimit(ASSESSMENT_SUMMARY_RATE)
  @RequirePermission(ASSESSMENT_TAKE_PERMISSION)
  @NoStore()
  @Get('summary')
  async getSummary(@Req() request: CallerRequest): Promise<AttemptSummaryResponse> {
    return this.summaryOut.toView(await this.summary.summarise(request.caller?.tenantId ?? '', request.caller?.userId ?? ''));
  }

  /** API-ASM-02: starts an attempt (an unsubmitted one is closed) and gives the drawn questions. */
  @RateLimit(ASSESSMENT_START_RATE)
  @RequirePermission(ASSESSMENT_TAKE_PERMISSION)
  @NoStore()
  @HttpCode(201)
  @Post('attempts')
  async startAttempt(
    @Query(new StrictValidationPipe(START_QUERY)) query: { language?: 'en' | 'hi' },
    @Headers('idempotency-key') key: string | undefined,
    @Req() request: CallerRequest,
  ): Promise<AttemptResponse> {
    new StrictValidationPipe(SubmitAnswersDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    const customerId = request.caller?.userId ?? '';
    const started = await this.draw.start(request.caller?.tenantId ?? '', customerId, query.language ?? 'en');
    const addresses: Record<string, string> = {};
    for (const q of started.questions) if (q.pictureId !== null) addresses[q.pictureId] = await this.pictures.addressFor(q.pictureId, customerId, PICTURE_SECONDS);
    return this.attemptOut.toStartView(started, addresses);
  }

  /** API-ASM-05: submits the answers once; the server scores, stores the result and gives it back (the same shape as the result route). */
  @RateLimit(ASSESSMENT_SUBMIT_RATE)
  @RequirePermission(ASSESSMENT_TAKE_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Post('attempts/:attemptId/submit')
  async submitAttempt(
    @Param(new StrictValidationPipe(SubmitAnswersDto.paramSchemas)) params: { attemptId: string },
    @Body(new StrictValidationPipe(SubmitAnswersDto.schemas)) body: SubmitAnswersBody,
    @Headers('idempotency-key') key: string | undefined,
    @Req() request: CallerRequest,
  ): Promise<ResultResponse> {
    new StrictValidationPipe(SubmitAnswersDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    const tenantId = request.caller?.tenantId ?? '';
    const customerId = request.caller?.userId ?? '';
    await this.submitting.submit(tenantId, customerId, params.attemptId, SubmitAnswersDto.toSubmitBody(body));
    return this.resultOut.toView(await this.results.read(tenantId, customerId, params.attemptId));
  }

  /** API-ASM-06: the stored result of the customer's own submitted attempt. */
  @RateLimit(ASSESSMENT_RESULT_RATE)
  @RequirePermission(ASSESSMENT_TAKE_PERMISSION)
  @NoStore()
  @Get('attempts/:attemptId/result')
  async getResult(@Param(new StrictValidationPipe(SubmitAnswersDto.paramSchemas)) params: { attemptId: string }, @Req() request: CallerRequest): Promise<ResultResponse> {
    return this.resultOut.toView(await this.results.read(request.caller?.tenantId ?? '', request.caller?.userId ?? '', params.attemptId));
  }
}
