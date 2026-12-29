/**
 * @file    idempotency.interceptor.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/interceptors/idempotency.interceptor.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-005-BE-03
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * IdempotencyInterceptor: intercept. Status steps, repeated actions and threat notes. In plain words: Put on every state-changing route that has the Idempotency-Key header in the contract.
 */

import { createHash, randomUUID } from 'node:crypto';
import { Observable, from, lastValueFrom } from 'rxjs';
import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { BaseException } from '@libs/common';
import { IdempotencyRecord } from '../models/idempotency-record.model.js';
import type { IdempotencyRecordRepository } from '../repositories/idempotency-record/contract.js';

/** Where the first answer is kept; the record holds only the reference (kept apart from the table, as the column name says). */
export interface ResultBodyStore {
  put(body: unknown): Promise<string>;
  get(reference: string): Promise<unknown>;
}

/** What the interceptor is given at wiring time. `maxAgeSeconds` comes from configuration (24 hours is the LLD suggestion). */
export interface IdempotencyOptions {
  readonly repository: IdempotencyRecordRepository;
  readonly store: ResultBodyStore;
  readonly maxAgeSeconds: number;
  readonly now?: () => number;
}

interface HttpRequest {
  method?: string;
  originalUrl?: string;
  url?: string;
  headers?: Record<string, unknown>;
  caller?: { userId?: unknown; tenantId?: unknown };
  body?: unknown;
}
interface HttpResponse {
  statusCode?: number;
  status?(code: number): unknown;
  setHeader?(name: string, value: string): unknown;
}

const KEY_HEADER = 'idempotency-key';
const KEY_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;
const READ_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
const text = (v: unknown): v is string => typeof v === 'string' && v !== '';

/** The same JSON value gives the same text, whatever order its fields came in. */
const ordered = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(ordered);
  if (v === null || typeof v !== 'object') return v;
  return Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordered((v as Record<string, unknown>)[k])]));
};

/**
 * What makes two requests to one route the same: the query and the body. A file upload has none: this interceptor runs before
 * the file is read (owner's decision, 30 Dec 2026).
 */
const requestHash = (request: HttpRequest): string | null => {
  const type = request.headers?.['content-type'];
  if (typeof type === 'string' && type.startsWith('multipart/')) return null;
  const query = (request.originalUrl ?? request.url ?? '').split('?')[1] ?? '';
  return createHash('sha256').update(JSON.stringify([query, ordered(request.body ?? null)])).digest('hex');
};

/**
 * IdempotencyInterceptor: intercept. Status steps, repeated actions and threat notes.
 * In plain words: Put on every state-changing route that has the Idempotency-Key header in the contract.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-005-BE-03
 * @story    US-PLT01-005
 * @subtask  ST-PLT01-005-BE-03
 * @contract none
 * @ac       AC-US-PLT01-005-02
 * @owasp A04 AC-SEC-PLT-21
 * @dependencies IdempotencyRecordRepository.find, IdempotencyRecordRepository.save
 */
export class IdempotencyInterceptor implements NestInterceptor {
  private readonly running = new Set<string>();

  constructor(private readonly options: IdempotencyOptions) {}

  /**
   * A write that carries an Idempotency-Key runs once: the first result is stored, a repeat gets that result back and does not run,
   * a request that arrives while the first still runs gets 409. The key with another request is refused with 409 and nothing runs. Reads, requests with no key and requests with no verified caller pass.
   */
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const http = context.switchToHttp();
    const request = http.getRequest<HttpRequest>();
    const method = String(request.method ?? '').toUpperCase();
    const key = request.headers?.[KEY_HEADER];
    const caller = request.caller;
    if (READ_METHODS.has(method) || key === undefined || !text(caller?.tenantId) || !text(caller?.userId)) return next.handle();
    if (typeof key !== 'string' || !KEY_PATTERN.test(key)) {
      throw new BaseException('IDEMPOTENCY_KEY_INVALID', 'The repeat-protection key is not valid.', 400);
    }
    const route = `${method} ${(request.originalUrl ?? request.url ?? '').split('?')[0]}`;
    return from(this.run(caller.tenantId, caller.userId, route, key, requestHash(request), http.getResponse<HttpResponse>(), next));
  }

  private async run(tenantId: string, callerId: string, route: string, key: string, hash: string | null, response: HttpResponse, next: CallHandler): Promise<unknown> {
    const { repository, store, maxAgeSeconds } = this.options;
    const nowMs = (this.options.now ?? Date.now)();
    const found = await repository.find(tenantId, callerId, route, key);
    if (found && !found.isExpired(nowMs, maxAgeSeconds)) {
      if (hash && found.request_hash && found.request_hash !== hash) {
        throw new BaseException('IDEMPOTENCY_KEY_REUSED', 'This repeat-protection key was used for another request.', 409);
      }
      response.status?.(found.result_status);
      response.setHeader?.('Idempotent-Replay', 'true');
      return store.get(found.result_body_ref);
    }
    const lock = JSON.stringify([tenantId, callerId, route, key]);
    if (this.running.has(lock)) throw new BaseException('REQUEST_IN_PROGRESS', 'The same request is still being handled.', 409);
    this.running.add(lock);
    try {
      const result = await lastValueFrom(next.handle(), { defaultValue: undefined });
      const record = IdempotencyRecord.from({
        id: randomUUID(), tenant_id: tenantId, key, route, caller_id: callerId,
        result_status: response.statusCode ?? 200, result_body_ref: await store.put(result), created_at: new Date(nowMs).toISOString(), request_hash: hash,
      });
      await repository.save(record);
      return result;
    } finally {
      this.running.delete(lock);
    }
  }
}
