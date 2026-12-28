/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/ask-speech.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-004-BE-01
 * @story US-CUS04-004
 * @contract API-AST-04
 * @slice 4  @action new  @kind controller
 */

import { Controller, Headers, HttpCode, Inject, Post, Req, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CLIP_MAX_BYTES, SpeechIntakeService } from '@libs/assistant';
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { AskSpeechRequestDto } from '../../dtos/assistant/ask-speech-request.dto.js';
import { AskSpeechTransformer } from '../../transformer/ask-speech.transformer.js';
import { ASSISTANT_ASK_RATE } from './ask-text.controller.js';
import type { AskingRequest } from './ask-text.controller.js';
import { ASSISTANT_USE_PERMISSION } from './assistant-window.controller.js';

interface UploadedClip {
  readonly buffer: Buffer;
}

/** The clip stays in memory, is one file of at most CLIP_MAX_BYTES, and nothing else comes with it (413 above the size). */
const CLIP = FileInterceptor(AskSpeechRequestDto.FILE_FIELD, { limits: { fileSize: CLIP_MAX_BYTES, files: 1, fields: 0 } });

/**
 * Class RTM: ST-CUS04-004-BE-01 | US-CUS04-004 | API-AST-04 | criteria none of its own (platform controls apply)
 * @class AskSpeechController
 * In plain words: Thin door for API-AST-04. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies SpeechIntakeService.ask (ST-CUS04-004-BE-05); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/assistant')
export class AskSpeechController {
  constructor(
    @Inject(SpeechIntakeService) private readonly speech: Pick<SpeechIntakeService, 'ask'>,
    @Inject(AskSpeechTransformer) private readonly out: Pick<AskSpeechTransformer, 'toResponse'>,
  ) {}

  /** API-AST-04: a spoken question. */
  @RateLimit(ASSISTANT_ASK_RATE)
  @RequirePermission(ASSISTANT_USE_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @UseInterceptors(CLIP)
  @Post('ask/speech')
  async ask(
    @UploadedFile() file: UploadedClip | undefined,
    @Headers('idempotency-key') key: string | undefined,
    @Req() request: AskingRequest,
  ): Promise<ReturnType<AskSpeechTransformer['toResponse']>> {
    new StrictValidationPipe(AskSpeechRequestDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    if (!file?.buffer) throw new ValidationFailedException([{ field: AskSpeechRequestDto.FILE_FIELD, message: 'Send a sound recording.' }]);
    const answer = await this.speech.ask({ customerId: request.caller?.userId ?? '', dealerId: request.caller?.unitId, key: key!, clip: { bytes: file.buffer } });
    return this.out.toResponse(answer);
  }
}
