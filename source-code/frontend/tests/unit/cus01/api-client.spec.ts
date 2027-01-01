/**
 * @file    api-client.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-12
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the one HTTP client sends cookies, adds one Idempotency-Key per action to every write, unwraps the answer envelope,
 * turns the standard error body into an ApiError, renews the token once on a 401 and hands a lost session to the session-ended handler.
 */
import { ApiClient, ApiError, type FetchInit, type FetchLike, type FetchResponse } from '@/lib/api-client';

interface Call { url: string; init: FetchInit }
function fake(answers: Array<FetchResponse | Error>): { fetch: FetchLike; calls: Call[] } {
  const calls: Call[] = [];
  let i = 0;
  return {
    calls,
    fetch: async (url, init) => {
      calls.push({ url, init });
      const a = answers[Math.min(i++, answers.length - 1)] as FetchResponse | Error;
      if (a instanceof Error) throw a;
      return a;
    },
  };
}
const ok = (data: unknown, status = 200): FetchResponse => ({ status, json: async () => ({ data }) });
const fail = (status: number, code: string, extra: Record<string, unknown> = {}): FetchResponse => ({
  status,
  json: async () => ({ error: { code, message: 'Fixed text.', requestId: 'req-1', ...extra } }),
});

describe('ApiClient', () => {
  it('GET sends cookies, no body and no Idempotency-Key, and returns the data of the envelope', async () => {
    const f = fake([ok({ state: 'ACTIVE' })]);
    const client = new ApiClient({ fetch: f.fetch });
    await expect(client.get('/api/customer/v1/auth/entry', { dealerToken: 'a b&c', language: 'hi' })).resolves.toEqual({ state: 'ACTIVE' });
    const { url, init } = f.calls[0] as Call;
    expect(url).toBe('/api/customer/v1/auth/entry?dealerToken=a%20b%26c&language=hi');
    expect(init.method).toBe('GET');
    expect(init.credentials).toBe('include');
    expect(init.body).toBeUndefined();
    expect(init.headers['Idempotency-Key']).toBeUndefined();
    expect(Object.keys(init.headers).join()).not.toMatch(/authorization|cookie/i);
  });

  it.each(['post', 'put', 'patch'] as const)('%s sends a JSON body, cookies and one Idempotency-Key of 16 to 64 characters', async (method) => {
    const f = fake([ok({ done: true })]);
    const client = new ApiClient({ fetch: f.fetch });
    await client[method]('/api/customer/v1/x', { a: 1 });
    const { init } = f.calls[0] as Call;
    expect(init.method).toBe(method.toUpperCase());
    expect(init.body).toBe('{"a":1}');
    expect(init.headers['Content-Type']).toBe('application/json');
    expect(init.headers['Idempotency-Key']).toMatch(/^[A-Za-z0-9_-]{16,64}$/);
    expect(init.credentials).toBe('include');
  });

  it('sends the same key again for a repeat of an action that had no answer, and a new key after an answer', async () => {
    const f = fake([new Error('offline'), ok({}), ok({})]);
    const client = new ApiClient({ fetch: f.fetch });
    await expect(client.post('/p', { n: 1 }, 'register')).rejects.toMatchObject({ code: 'NETWORK_ERROR', status: 0 });
    await client.post('/p', { n: 1 }, 'register');
    await client.post('/p', { n: 1 }, 'register');
    const keys = f.calls.map((c) => c.init.headers['Idempotency-Key']);
    expect(keys[0]).toBe(keys[1]);
    expect(keys[2]).not.toBe(keys[1]);
  });

  it('returns nothing for a 204 answer', async () => {
    const f = fake([{ status: 204, json: async () => { throw new Error('no body'); } }]);
    await expect(new ApiClient({ fetch: f.fetch }).post('/p', {})).resolves.toBeUndefined();
  });

  it('maps the standard error body to an ApiError with the fields', async () => {
    const f = fake([fail(422, 'VALIDATION_FAILED', { fields: [{ name: 'mobile', message: 'Bad.' }, { field: 'code', message: 'Also bad.' }] })]);
    const err = await new ApiClient({ fetch: f.fetch }).post('/p', {}).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err).toMatchObject({ status: 422, code: 'VALIDATION_FAILED', message: 'Fixed text.', requestId: 'req-1' });
    expect((err as ApiError).fieldMessage('mobile')).toBe('Bad.');
    expect((err as ApiError).fieldMessage('code')).toBe('Also bad.');
    expect((err as ApiError).fieldMessage('none')).toBeUndefined();
  });

  it('shows a fixed message for an answer that is not the standard error body (the body is not echoed)', async () => {
    const f = fake([{ status: 502, json: async () => { throw new Error('<html>secret trace</html>'); } }]);
    const err = (await new ApiClient({ fetch: f.fetch }).get('/g').catch((e: unknown) => e)) as ApiError;
    expect(err.code).toBe('UNEXPECTED_ANSWER');
    expect(err.status).toBe(502);
    expect(err.message).not.toContain('secret');
  });

  it('on a 401 renews the token once and repeats the call', async () => {
    const f = fake([fail(401, 'SESSION_EXPIRED'), { status: 204, json: async () => ({}) }, ok({ fine: true })]);
    const ended = vi.fn();
    const client = new ApiClient({ fetch: f.fetch, onSessionEnded: ended });
    await expect(client.get('/api/customer/v1/auth/session')).resolves.toEqual({ fine: true });
    expect(f.calls.map((c) => c.url)).toEqual(['/api/customer/v1/auth/session', '/api/customer/v1/auth/token/refresh', '/api/customer/v1/auth/session']);
    expect(ended).not.toHaveBeenCalled();
  });

  it('DEF-CUS-047: a renewal refused because no cookie is left (422) is an ended session', async () => {
    const f = fake([fail(401, 'UNAUTHENTICATED'), fail(422, 'VALIDATION_FAILED')]);
    const ended = vi.fn();
    const err = await new ApiClient({ fetch: f.fetch, onSessionEnded: ended }).get('/api/customer/v1/auth/session').catch((e: unknown) => e);
    expect(err).toMatchObject({ status: 401 });
    expect(ended).toHaveBeenCalledTimes(1);
  });

  it('DEF-CUS-047: a 422 of the repeated request is that request refused, not an ended session', async () => {
    const f = fake([fail(401, 'UNAUTHENTICATED'), ok({}), fail(422, 'VALIDATION_FAILED')]);
    const ended = vi.fn();
    const err = await new ApiClient({ fetch: f.fetch, onSessionEnded: ended }).get('/api/customer/v1/auth/session').catch((e: unknown) => e);
    expect(err).toMatchObject({ status: 422 });
    expect(ended).not.toHaveBeenCalled();
  });

  it('hands the session to the session-ended handler when the token cannot be renewed', async () => {
    const f = fake([fail(401, 'SESSION_EXPIRED'), fail(401, 'REFRESH_REUSED')]);
    const ended = vi.fn();
    const err = await new ApiClient({ fetch: f.fetch, onSessionEnded: ended }).get('/api/customer/v1/auth/session').catch((e: unknown) => e);
    expect(err).toMatchObject({ status: 401 });
    expect(ended).toHaveBeenCalledTimes(1);
  });

  it('does not treat a wrong code as an ended session and does not try to renew a sign-in call', async () => {
    const f = fake([fail(401, 'CODE_WRONG', { fields: [{ name: 'triesLeft', message: '3' }] })]);
    const ended = vi.fn();
    const err = (await new ApiClient({ fetch: f.fetch, onSessionEnded: ended }).post('/api/customer/v1/auth/code/verify', {}).catch((e: unknown) => e)) as ApiError;
    expect(err.code).toBe('CODE_WRONG');
    expect(err.fieldMessage('triesLeft')).toBe('3');
    expect(ended).not.toHaveBeenCalled();
    expect(f.calls).toHaveLength(1);
  });

  it('reads the Retry-After header of a 429 answer', async () => {
    const res: FetchResponse = { status: 429, json: async () => ({ error: { code: 'CODE_RATE_LIMITED', message: 'Wait.', requestId: 'r' } }), headers: { get: (n) => (n.toLowerCase() === 'retry-after' ? '120' : null) } };
    const err = (await new ApiClient({ fetch: fake([res]).fetch }).post('/p', {}).catch((e: unknown) => e)) as ApiError;
    expect(err.retryAfterSeconds).toBe(120);
  });

  it('puts the base address in front of every path', async () => {
    const f = fake([ok({})]);
    await new ApiClient({ fetch: f.fetch, baseUrl: 'https://api.example.test' }).get('/p');
    expect((f.calls[0] as Call).url).toBe('https://api.example.test/p');
  });
});
