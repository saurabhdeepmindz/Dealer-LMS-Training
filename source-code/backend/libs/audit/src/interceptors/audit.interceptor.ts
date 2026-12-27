/**
 * @file    audit.interceptor.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/interceptors/audit.interceptor.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-03
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AuditInterceptor: intercept. Audit: tamper-evident entries. In plain words: Put @Audited('action') on an administrator route; the entry is written for you.
 */

import { SetMetadata } from '@nestjs/common';
import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { BaseException } from '@libs/common';
import { Observable } from 'rxjs';
import type { AuditEvent } from '../services/audit-writer.service.js';

const AUDITED_KEY = 'plt01:audited-action';

/** Route decorator: `@Audited('close dealer')` writes an audit entry for the route, in the same transaction. */
export const Audited = (action: string): MethodDecorator & ClassDecorator => SetMetadata(AUDITED_KEY, action);

/** What the interceptor needs from AuditWriter.record. */
export interface AuditRecorder {
  record(event: AuditEvent): Promise<unknown>;
}

/** What the interceptor needs from TransactionHelper.run (a run inside a run joins the open transaction). */
export interface AuditTransaction {
  run<T>(work: () => Promise<T>): Promise<T>;
}

interface AuditedRequest {
  method?: unknown;
  url?: unknown;
  caller?: { userId?: unknown; tenantId?: unknown; unitId?: unknown };
}

/**
 * AuditInterceptor: intercept. Audit: tamper-evident entries.
 * In plain words: Put @Audited('action') on an administrator route; the entry is written for you.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-03
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-03
 * @contract none
 * @ac       AC-US-PLT01-012-02
 * @dependencies none (framework only)
 */
export class AuditInterceptor implements NestInterceptor {
  constructor(
    private readonly audit: AuditRecorder,
    private readonly transaction: AuditTransaction,
  ) {}

  /**
   * For a route marked @Audited: runs the route and writes its entry in one transaction, so an entry that cannot be written refuses the
   * action. A route refused with 401 or 403 writes a refusal entry, any other error a failure entry; the original error is passed on.
   */
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const action = (Reflect.getMetadata(AUDITED_KEY, context.getHandler()) ?? Reflect.getMetadata(AUDITED_KEY, context.getClass())) as string | undefined;
    if (typeof action !== 'string' || action === '') return next.handle();
    const request = context.switchToHttp().getRequest<AuditedRequest>();
    const what = `${action}: ${typeof request?.method === 'string' ? request.method : '?'} ${typeof request?.url === 'string' ? (request.url.split(/[?#]/)[0] ?? '') : '?'}`;
    return new Observable((subscriber) => {
      this.run(next, request, what).then(
        (value) => { subscriber.next(value); subscriber.complete(); },
        (error: unknown) => subscriber.error(error),
      );
    });
  }

  private async run(next: CallHandler, request: AuditedRequest, what: string): Promise<unknown> {
    let routeError: { error: unknown } | undefined;
    try {
      return await this.transaction.run(async () => {
        let result: unknown;
        try {
          result = await new Promise((resolve, reject) => {
            let last: unknown;
            next.handle().subscribe({ next: (v) => { last = v; }, error: reject, complete: () => resolve(last) });
          });
        } catch (error) {
          routeError = { error };
          throw error;
        }
        await this.audit.record({ kind: 'action', what, result: 'applied', request });
        return result;
      });
    } catch (error) {
      if (!routeError) throw error;
      await this.recordFailure(request, what, routeError.error);
      throw routeError.error;
    }
  }

  /** After a failed route the transaction is gone, so the refusal or failure entry is written in a transaction of its own; a problem here never hides the original error. */
  private async recordFailure(request: AuditedRequest, what: string, error: unknown): Promise<void> {
    const refused = error instanceof BaseException && (error.status === 401 || error.status === 403);
    try {
      await this.transaction.run(() => this.audit.record(refused
        ? { kind: 'refusal', what, result: 'refused', request }
        : { kind: 'action', what, result: 'failure', request }));
    } catch {
      /* the route's own error is the answer; the missing entry is the audit system's own alarm to raise */
    }
  }
}
