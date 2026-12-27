/**
 * @file    outside-call-client.service.spec.ts
 * @module  Messaging
 * @story   US-PLT01-016
 * @subtask ST-PLT01-016-BE-01
 * @tc      TC-PLT01-016-S02, TC-PLT01-016-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every call to a provider goes through the client: a destination by name, the configured address,
 * a time-out, retries that wait longer, a breaker, a cap on calls at once, and a failure without provider detail.
 */
import { BaseException } from '@libs/common';
import { describe, expect, it, vi } from 'vitest';
import { OutsideCallFailedException } from '../errors/outside-call-failed.exception.js';
import { AddressAllowList } from '../policies/address-allow-list.policy.js';
import { RetryPolicy } from '../policies/retry.policy.js';
import { CircuitBreaker } from './circuit-breaker.service.js';
import { ConcurrencyCap } from './concurrency-cap.service.js';
import { OutsideCallClient, fetchTransport } from './outside-call-client.service.js';
import type { Transport } from './outside-call-client.service.js';

const SECRET_TEXT = 'ECONNREFUSED 10.1.2.3:443 key=abc123 https://api.provider.example/internal';

function build(transport: Transport, over: { maxAttempts?: number; threshold?: number; maxConcurrent?: number; timeoutMs?: number } = {}) {
  const sleeps: number[] = [];
  const client = new OutsideCallClient({
    allowList: new AddressAllowList({ sms: 'https://sms.example.test/v1' }),
    breaker: new CircuitBreaker({ failureThreshold: over.threshold ?? 3, openSeconds: 30 }),
    cap: new ConcurrencyCap({ maxConcurrent: over.maxConcurrent ?? 5 }),
    retry: new RetryPolicy({ maxAttempts: over.maxAttempts ?? 3, baseDelayMs: 100, maxDelayMs: 1000 }),
    transport,
    timeoutMs: over.timeoutMs ?? 1000,
    sleep: async (ms) => { sleeps.push(ms); },
  });
  return { client, sleeps };
}
const ok = (body: unknown = { ok: true }): Transport => vi.fn(async () => ({ status: 200, body }));
const boom = (): Transport => vi.fn(async () => { throw new Error(SECRET_TEXT); });
const failure = async (p: Promise<unknown>): Promise<OutsideCallFailedException> => {
  try {
    await p;
  } catch (e) {
    return e as OutsideCallFailedException;
  }
  throw new Error('expected a failure');
};

describe('OutsideCallClient.call', () => {
  it('goes to the configured address of the name and returns the answer', async () => {
    const t = ok({ id: 7 });
    const { client } = build(t);
    await expect(client.call('sms', { method: 'POST', path: '/send', body: { to: 'x' } })).resolves.toEqual({ status: 200, body: { id: 7 } });
    expect(t).toHaveBeenCalledTimes(1);
    const sent = (t as unknown as { mock: { calls: Array<[{ url: string; method: string; body: string }]> } }).mock.calls[0][0];
    expect(sent.url).toBe('https://sms.example.test/v1/send');
    expect(sent.method).toBe('POST');
    expect(sent.body).toBe('{"to":"x"}');
  });

  /**
   * @tc TC-PLT01-016-S02
   * @ac AC-US-PLT01-016-02
   * @owasp A10 AC-SEC-PLT-61
   * Given a slow or failing outside system, when the server calls it, then the call times out, the failure is
   * handled and no internal detail is returned.
   */
  it('TC-PLT01-016-S02 times out a call that does not answer, and aborts it', async () => {
    let signal: AbortSignal | undefined;
    const t: Transport = (call) => { signal = call.signal; return new Promise(() => undefined); };
    const { client } = build(t, { maxAttempts: 1, timeoutMs: 20 });
    const e = await failure(client.call('sms', {}));
    expect(e).toBeInstanceOf(OutsideCallFailedException);
    expect([e.reason, e.status]).toEqual(['timeout', 504]);
    expect(signal?.aborted).toBe(true);
  });

  it('TC-PLT01-016-S02 hands the caller a failure with no provider detail, and keeps the cause for the log', async () => {
    const { client } = build(boom(), { maxAttempts: 1 });
    const e = await failure(client.call('sms', {}));
    expect(e.toBody('req-12345678')).toEqual({
      code: 'OUTSIDE_CALL_FAILED', message: OutsideCallFailedException.MESSAGE, requestId: 'req-12345678', fields: [],
    });
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/ECONNREFUSED|10\.1\.2\.3|abc123|provider/);
    expect((e.cause as Error).message).toContain('ECONNREFUSED');
  });

  it('TC-PLT01-016-S02 treats a provider answer of 500 or more as a failure and never repeats its body', async () => {
    const { client } = build(vi.fn(async () => ({ status: 503, body: SECRET_TEXT })), { maxAttempts: 1 });
    const e = await failure(client.call('sms', {}));
    expect(e.status).toBe(502);
    expect(JSON.stringify(e.toBody('r'))).not.toContain('abc123');
  });

  /**
   * @tc TC-PLT01-016-S03
   * @ac AC-US-PLT01-016-03
   * @owasp A10 AC-SEC-PLT-62
   * Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer
   * each time and stop after a stated number, a breaker stops further calls for a stated time, and the number of
   * calls at once is capped.
   */
  it('TC-PLT01-016-S03 retries with longer waits and stops after the stated number of attempts', async () => {
    const t = boom();
    const { client, sleeps } = build(t, { maxAttempts: 4 });
    await failure(client.call('sms', {}));
    expect(t).toHaveBeenCalledTimes(4);
    expect(sleeps).toEqual([100, 200, 400]);
  });

  it('TC-PLT01-016-S03 returns the answer of a later attempt when one succeeds', async () => {
    let n = 0;
    const t: Transport = async () => { if (++n < 3) throw new Error('x'); return { status: 200, body: 'fine' }; };
    const { client, sleeps } = build(t);
    await expect(client.call('sms', {})).resolves.toEqual({ status: 200, body: 'fine' });
    expect(sleeps).toEqual([100, 200]);
  });

  it('TC-PLT01-016-S03 stops calls to a failing destination once the breaker is open, without calling it', async () => {
    const t = boom();
    const { client } = build(t, { maxAttempts: 1, threshold: 2 });
    await failure(client.call('sms', {}));
    await failure(client.call('sms', {}));
    expect(t).toHaveBeenCalledTimes(2);
    const e = await failure(client.call('sms', {}));
    expect([e.reason, e.status]).toEqual(['circuit_open', 503]);
    expect(t).toHaveBeenCalledTimes(2);
  });

  it('TC-PLT01-016-S03 caps the calls at once, refuses the next one, and gives the place back when a call ends', async () => {
    let release: (() => void) | undefined;
    const t: Transport = () => new Promise((resolve) => { release = () => resolve({ status: 200, body: 1 }); });
    const { client } = build(t, { maxConcurrent: 1 });
    const first = client.call('sms', {});
    const e = await failure(client.call('sms', {}));
    expect([e.reason, e.status]).toEqual(['busy', 503]);
    release?.();
    await first;
    const again = client.call('sms', {});
    release?.();
    await expect(again).resolves.toMatchObject({ status: 200 });
  });

  it('TC-PLT01-016-S03 gives the place back after a failure too', async () => {
    const { client } = build(boom(), { maxAttempts: 1, maxConcurrent: 1, threshold: 99 });
    await failure(client.call('sms', {}));
    const e = await failure(client.call('sms', {}));
    expect(e.reason).toBe('failed');
  });

  it('does not retry or count against the breaker when the provider refuses our request (4xx)', async () => {
    const t = vi.fn(async () => ({ status: 400, body: 'bad' }));
    const { client, sleeps } = build(t, { threshold: 1 });
    const e = await failure(client.call('sms', {}));
    expect([e.reason, t.mock.calls.length, sleeps.length]).toEqual(['failed', 1, 0]);
    await failure(client.call('sms', {}));
    expect(t.mock.calls.length).toBe(2);
  });

  it('retries a 429 and a 408 answer like a server failure', async () => {
    for (const status of [429, 408]) {
      const t = vi.fn(async () => ({ status, body: null }));
      const { client } = build(t, { maxAttempts: 2 });
      await failure(client.call('sms', {}));
      expect(t.mock.calls.length).toBe(2);
    }
  });

  /**
   * @tc TC-PLT01-016-S01
   * @ac AC-US-PLT01-016-01
   * @owasp A10 AC-SEC-PLT-60
   * Given a user-supplied address in any field, when the server would fetch it, then it is refused.
   */
  it('TC-PLT01-016-S01 refuses an address, and calls nothing', async () => {
    const t = ok();
    const { client } = build(t);
    for (const target of ['https://evil.example/x', 'http://169.254.169.254/', 'localhost', 'unknown']) {
      const e = await failure(client.call(target, {}));
      expect(e).toBeInstanceOf(BaseException);
      expect(e.status).toBe(422);
    }
    expect(t).not.toHaveBeenCalled();
  });

  it('TC-PLT01-016-S01 refuses a path that would leave the configured host, and calls nothing', async () => {
    const t = ok();
    const { client } = build(t);
    for (const path of ['//evil.example', 'https://evil.example', '/../x']) {
      expect((await failure(client.call('sms', { path }))).status).toBe(422);
    }
    expect(t).not.toHaveBeenCalled();
  });

  it('does not let a caller choose the Host or the length of the call', async () => {
    const t = ok();
    const { client } = build(t);
    await client.call('sms', { headers: { Host: 'evil.example', 'Content-Length': '1', 'X-Api': 'k' } });
    const sent = (t as unknown as { mock: { calls: Array<[{ headers: Record<string, string> }]> } }).mock.calls[0][0];
    expect(sent.headers).toEqual({ 'X-Api': 'k' });
  });
});

describe('fetchTransport', () => {
  it('sends the call with the global fetch, with the abort signal, and gives back status and parsed body', async () => {
    const f = vi.fn(async () => new Response(JSON.stringify({ a: 1 }), { status: 201, headers: { 'content-type': 'application/json' } }));
    vi.stubGlobal('fetch', f);
    try {
      const r = await fetchTransport({ url: 'https://sms.example.test/v1', method: 'POST', headers: { a: 'b' }, body: '{}', signal: new AbortController().signal });
      expect(r).toEqual({ status: 201, body: { a: 1 } });
      expect(f.mock.calls[0]).toMatchObject([ 'https://sms.example.test/v1', { method: 'POST', redirect: 'error' } ]);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
