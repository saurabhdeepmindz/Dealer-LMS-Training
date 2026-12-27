/**
 * @file    idempotency.interceptor.spec.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-03
 * @tc      TC-PLT01-005-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: an action sent twice (double click, retry, replay) with the same key has its effect once; the second
 * gets the stored first answer; a second request that arrives while the first runs gets 409.
 */
import { describe, expect, it } from 'vitest';
import { firstValueFrom, defer, of, throwError } from 'rxjs';
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { BaseException } from '@libs/common';
import { IdempotencyInterceptor } from './idempotency.interceptor.js';
import type { ResultBodyStore } from './idempotency.interceptor.js';
import { InMemoryIdempotencyRecordRepository } from '../repositories/idempotency-record/in-memory.fakes.js';

const NOW = Date.parse('2026-12-27T23:00:00.000Z');

const storeOf = (): ResultBodyStore & { bodies: Map<string, unknown> } => {
  const bodies = new Map<string, unknown>();
  return { bodies, async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
};

const ctxOf = (over: { method?: string; key?: string | null; caller?: unknown; url?: string } = {}) => {
  const response = { statusCode: 201, headers: {} as Record<string, string>, status(n: number) { this.statusCode = n; return this; }, setHeader(k: string, v: string) { this.headers[k] = v; } };
  const request = {
    method: over.method ?? 'POST',
    originalUrl: over.url ?? '/orders?x=1',
    headers: over.key === null ? {} : { 'idempotency-key': over.key ?? 'key-12345678' },
    caller: over.caller === undefined ? { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' } : over.caller,
  };
  const context = { switchToHttp: () => ({ getRequest: () => request, getResponse: () => response }) } as unknown as ExecutionContext;
  return { context, response };
};

const make = (clock = () => NOW) => {
  const repo = new InMemoryIdempotencyRecordRepository();
  const store = storeOf();
  return { repo, store, interceptor: new IdempotencyInterceptor({ repository: repo, store, maxAgeSeconds: 86400, now: clock }) };
};

const counting = (body: unknown = { id: 'o-1' }) => {
  let runs = 0;
  const handler: CallHandler = { handle: () => defer(() => { runs += 1; return of(body); }) };
  return { handler, runs: () => runs };
};

describe('IdempotencyInterceptor.intercept', () => {
  it('runs the action the first time and stores its result under the key', async () => {
    const { interceptor, repo } = make();
    const { handler, runs } = counting();
    const out = await firstValueFrom(interceptor.intercept(ctxOf().context, handler));
    expect(out).toEqual({ id: 'o-1' });
    expect(runs()).toBe(1);
    expect(repo.rows.size).toBe(1);
  });

  it('a second request with the same key has NO second effect: the stored first result comes back (TC-PLT01-005-S02)', async () => {
    const { interceptor } = make();
    const { handler, runs } = counting();
    await firstValueFrom(interceptor.intercept(ctxOf().context, handler));
    const second = ctxOf();
    const again = await firstValueFrom(interceptor.intercept(second.context, handler));
    expect(again).toEqual({ id: 'o-1' });
    expect(runs()).toBe(1);
    expect(second.response.statusCode).toBe(201);
    expect(second.response.headers['Idempotent-Replay']).toBe('true');
  });

  it('a different key, route, caller or tenant is a different action', async () => {
    const { interceptor } = make();
    const { handler, runs } = counting();
    await firstValueFrom(interceptor.intercept(ctxOf().context, handler));
    await firstValueFrom(interceptor.intercept(ctxOf({ key: 'other-key-1234' }).context, handler));
    await firstValueFrom(interceptor.intercept(ctxOf({ url: '/other' }).context, handler));
    await firstValueFrom(interceptor.intercept(ctxOf({ caller: { userId: 'u-2', tenantId: 't-1', unitId: 'x' } }).context, handler));
    await firstValueFrom(interceptor.intercept(ctxOf({ caller: { userId: 'u-1', tenantId: 't-2', unitId: 'x' } }).context, handler));
    expect(runs()).toBe(5);
  });

  it('a second request that arrives while the first is still running gets 409', async () => {
    const { interceptor } = make();
    let release: () => void = () => {};
    const gate = new Promise<void>((r) => { release = r; });
    const slow: CallHandler = { handle: () => defer(async () => { await gate; return { id: 'o-1' }; }) };
    const first = firstValueFrom(interceptor.intercept(ctxOf().context, slow));
    await new Promise((r) => setTimeout(r, 5));
    const second = await firstValueFrom(interceptor.intercept(ctxOf().context, counting().handler)).catch((e: unknown) => e);
    expect(second).toBeInstanceOf(BaseException);
    expect((second as BaseException).status).toBe(409);
    release();
    await first;
  });

  it('a failed action leaves no record and no lock: the retry runs again', async () => {
    const { interceptor, repo } = make();
    const failing: CallHandler = { handle: () => throwError(() => new Error('boom')) };
    await expect(firstValueFrom(interceptor.intercept(ctxOf().context, failing))).rejects.toThrow('boom');
    expect(repo.rows.size).toBe(0);
    const { handler, runs } = counting();
    await firstValueFrom(interceptor.intercept(ctxOf().context, handler));
    expect(runs()).toBe(1);
  });

  it('passes a read (GET) and a request with no key straight through', async () => {
    const { interceptor, repo } = make();
    const { handler, runs } = counting();
    await firstValueFrom(interceptor.intercept(ctxOf({ method: 'GET' }).context, handler));
    await firstValueFrom(interceptor.intercept(ctxOf({ key: null }).context, handler));
    expect(runs()).toBe(2);
    expect(repo.rows.size).toBe(0);
  });

  it('passes a request with no verified caller straight through (nothing to scope the key to)', async () => {
    const { interceptor, repo } = make();
    await firstValueFrom(interceptor.intercept(ctxOf({ caller: null }).context, counting().handler));
    expect(repo.rows.size).toBe(0);
  });

  it('refuses a key that is too short, too long or has odd characters with a 400, and does not run the action', async () => {
    const { interceptor } = make();
    const { handler, runs } = counting();
    for (const key of ['short', 'x'.repeat(129), 'has space in it', 'a;b;c;d;e;f;g;h']) {
      try {
        interceptor.intercept(ctxOf({ key }).context, handler);
        expect.unreachable();
      } catch (e) {
        expect((e as BaseException).status).toBe(400);
      }
    }
    expect(runs()).toBe(0);
  });

  it('runs the action again once the stored record is older than the time it is kept (no own date arithmetic, only seconds)', async () => {
    let now = NOW;
    const { interceptor } = make(() => now);
    const { handler, runs } = counting();
    await firstValueFrom(interceptor.intercept(ctxOf().context, handler));
    now = NOW + 86399_000;
    await firstValueFrom(interceptor.intercept(ctxOf().context, handler));
    expect(runs()).toBe(1);
    now = NOW + 86401_000;
    await firstValueFrom(interceptor.intercept(ctxOf().context, handler));
    expect(runs()).toBe(2);
  });
});
