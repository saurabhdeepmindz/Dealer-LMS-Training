/**
 * @file    session-api.spec.ts
 * @module  Frontend
 * @story   US-CUS02-007
 * @subtask ST-CUS02-007-FE-06
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the session client reads GET API-AUTH-06 and keeps only name, language and the two times; it ends the session with POST API-AUTH-05 and an Idempotency-Key; the mobile number is never kept.
 */
import { ApiClient, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { SessionApi } from '@/features/auth/services/session.service';
import { operation } from '../cus01/support/contract';

interface Call { url: string; init: { method?: string; headers?: Record<string, string>; body?: string } }
const reply = (status: number, body: unknown): FetchResponse => ({ status, ok: status < 300, headers: { get: () => null }, json: async () => body, text: async () => JSON.stringify(body) }) as unknown as FetchResponse;
function fakeFetch(answers: Array<FetchResponse | Error>): { fetch: FetchLike; calls: Call[] } {
  const calls: Call[] = [];
  return { calls, fetch: (async (url: string, init: Call['init']) => { calls.push({ url, init }); const a = answers.shift(); if (a instanceof Error) throw a; return a as FetchResponse; }) as unknown as FetchLike };
}
const SESSION = { data: { customerId: 'C-1', name: 'Ravi', language: 'hi', idleSeconds: 90, noticeSeconds: 20, expiresAt: '2026-12-28T18:00:00.000Z', deviceKind: 'kiosk', phone: 'x' } };

describe('SessionApi.read (API-AUTH-06)', () => {
  it('is an operation of the contract', () => {
    expect(operation('/api/customer/v1/auth/session', 'get')).toBeDefined();
    expect(operation('/api/customer/v1/auth/session/end', 'post')).toBeDefined();
  });
  it('calls GET auth/session and keeps name, language, the two times and the device kind only', async () => {
    const f = fakeFetch([reply(200, SESSION)]);
    const out = await new SessionApi(new ApiClient({ fetch: f.fetch })).read();
    expect(f.calls[0].url).toBe('/api/customer/v1/auth/session');
    expect(f.calls[0].init.method).toBe('GET');
    expect(out).toEqual({ name: 'Ravi', language: 'hi', idleSeconds: 90, noticeSeconds: 20, deviceKind: 'kiosk' });
  });
  it('refuses an answer that is not the contract shape', async () => {
    const f = fakeFetch([reply(200, { data: { name: 'Ravi', language: 'fr', idleSeconds: 90, noticeSeconds: 20 } })]);
    await expect(new SessionApi(new ApiClient({ fetch: f.fetch })).read()).rejects.toMatchObject({ code: 'UNEXPECTED_ANSWER' });
  });
  it('lets a refusal through as the standard error', async () => {
    const f = fakeFetch([reply(404, { code: 'NOT_FOUND', message: 'No session.' })]);
    await expect(new SessionApi(new ApiClient({ fetch: f.fetch })).read()).rejects.toMatchObject({ status: 404 });
  });
});

describe('SessionApi.end (API-AUTH-05)', () => {
  it('calls POST auth/session/end with an Idempotency-Key and no body, and expects 204', async () => {
    const f = fakeFetch([reply(204, null)]);
    await new SessionApi(new ApiClient({ fetch: f.fetch })).end();
    expect(f.calls[0].url).toBe('/api/customer/v1/auth/session/end');
    expect(f.calls[0].init.method).toBe('POST');
    expect(f.calls[0].init.headers?.['Idempotency-Key']).toMatch(/^.{16,64}$/);
    expect(f.calls[0].init.body ?? '').not.toMatch(/phone|mobile/i);
  });
  it('lets a refusal through so the caller can retry', async () => {
    const f = fakeFetch([new Error('offline')]);
    await expect(new SessionApi(new ApiClient({ fetch: f.fetch })).end()).rejects.toBeDefined();
  });
});
