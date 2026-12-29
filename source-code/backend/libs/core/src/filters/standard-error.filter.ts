/**
 * @file    standard-error.filter.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/filters/standard-error.filter.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-06
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * StandardErrorFilter: catch. Nothing sensitive in answers and logs, no failure detail. In plain words: Registered once per app; an epic throws its own exception and the filter makes the body.
 */

import { randomUUID } from 'node:crypto';
import { HttpException } from '@nestjs/common';
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { BaseException } from '@libs/common';
import type { StandardErrorBody } from '@libs/common';
import type { MaskedLogger } from '@libs/observability';
import { InternalErrorException } from '../errors/internal-error.exception.js';

interface Answer {
  status: (code: number) => Answer;
  json: (body: unknown) => unknown;
  headersSent?: boolean;
}

/** Fixed code and text per status of a framework error; the text of the framework error itself is never sent. */
const FIXED: Readonly<Record<number, readonly [string, string]>> = {
  400: ['BAD_REQUEST', 'The request is not valid.'],
  401: ['UNAUTHORIZED', 'Sign in to continue.'],
  403: ['FORBIDDEN', 'You do not have the right for this action.'],
  404: ['NOT_FOUND', 'The item was not found.'],
  405: ['METHOD_NOT_ALLOWED', 'This method is not allowed here.'],
  409: ['CONFLICT', 'The request conflicts with the current state.'],
  413: ['PAYLOAD_TOO_LARGE', 'The request is too large.'],
  422: ['VALIDATION_FAILED', 'Check the fields and try again.'],
  429: ['TOO_MANY_REQUESTS', 'Too many requests. Try again later.'],
};
const GENERIC: readonly [string, string] = ['REQUEST_FAILED', 'The request could not be completed.'];
export const SAFE_REQUEST_ID = /^[A-Za-z0-9-]{8,64}$/;

/**
 * StandardErrorFilter: catch. Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Registered once per app; an epic throws its own exception and the filter makes the body.
 * Any other failure is logged with its request id and answered with the standard 500 body.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-06
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-06
 * @contract none
 * @ac       AC-US-PLT01-011-03
 * @owasp A05 AC-SEC-PLT-30
 * @dependencies BaseException.toBody, MaskedLogger.error
 */
export class StandardErrorFilter implements ExceptionFilter {
  constructor(private readonly logger: MaskedLogger) {}

  /**
   * StandardErrorFilter.catch: Failure answer is the standard body without detail
   * In plain words: answers every failure with { code, message, requestId, fields } and the matching status.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-06
   * @contract none
   * @ac       AC-US-PLT01-011-03
   * @dependencies BaseException.toBody, MaskedLogger.error
   */
  catch(exception: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const res = http.getResponse<Answer>();
    const requestId = this.requestIdOf(http.getRequest<{ headers?: Record<string, unknown> }>());
    const { status, body } = this.answerFor(exception, requestId);
    if (status >= 500) this.logger.error('request failed', { requestId, status, error: exception });
    if (res.headersSent) return;
    res.status(status).json(body);
  }

  private answerFor(exception: unknown, requestId: string): { status: number; body: StandardErrorBody } {
    if (exception instanceof BaseException) return { status: exception.status, body: exception.toBody(requestId) };
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const [code, message] = status >= 500 ? this.internal() : (FIXED[status] ?? GENERIC);
      return { status, body: { code, message, requestId, fields: [] } };
    }
    return { status: 500, body: new InternalErrorException().toBody(requestId) };
  }

  private internal(): readonly [string, string] {
    return [InternalErrorException.CODE, InternalErrorException.MESSAGE];
  }

  private requestIdOf(req: { headers?: Record<string, unknown> } | undefined): string {
    const sent = req?.headers?.['x-request-id'];
    return typeof sent === 'string' && SAFE_REQUEST_ID.test(sent) ? sent : randomUUID();
  }
}
