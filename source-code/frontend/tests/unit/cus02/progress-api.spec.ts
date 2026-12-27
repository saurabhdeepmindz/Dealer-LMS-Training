/**
 * @file    progress-api.spec.ts
 * @module  Frontend
 * @story   US-CUS02-011
 * @subtask ST-CUS02-011-FE-04
 * @contract API-PRG-02, API-PRG-04
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the progress client reads GET API-PRG-02 and keeps only stage and tip states; it saves with PUT API-PRG-04 and an
 * Idempotency-Key (made once per action, or given by the queue); the shared client sends a given key unchanged.
 */
import { ApiClient, ApiError, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { ProgressApi, type AnswerQueue } from '@/features/programme/services/progress.service';
import { operation, bodyNames } from '../cus01/support/contract';

interface Call { url: string; init: { method?: string; headers?: Record<string, string>; body?: string } }
const reply = (status: number, body: unknown): FetchResponse => ({ status, ok: status < 300, headers: { get: () => null }, json: async () => body, text: async () => JSON.stringify(body) }) as unknown as FetchResponse;
function fakeFetch(answers: Array<FetchResponse | Error>): { fetch: FetchLike; calls: Call[] } {
  const calls: Call[] = [];
  return { calls, fetch: (async (url: string, init: Call['init']) => { calls.push({ url, init }); const a = answers.shift(); if (a instanceof Error) throw a; return a as FetchResponse; }) as unknown as FetchLike };
}
const SAVED = { data: { lessonId: 'l1', state: 'seen', tipIndex: 2, savedAt: '2026-12-28T10:00:00.000Z', stageState: 'open' } };
const READ = { data: { percent: 40, stagesStarted: 1, stagesTotal: 3, lessonsDone: 2, lessonsTotal: 5, stages: [{ stageId: 's1', state: 'open', percent: 40 }], next: { stageId: 's1', lessonId: 'l3', tipIndex: 1 }, scores: [{ stageId: 's1', score: 3, outOf: 5 }], rewards: [{ rewardId: 'r', name: 'Asha', earnedAt: 'x' }], certificateEarned: false } };

describe('ApiClient.putWithKey', () => {
  it('sends the given Idempotency-Key unchanged and does not make or release another', async () => {
    const f = fakeFetch([reply(200, SAVED)]);
    const made: string[] = [];
    const client = new ApiClient({ fetch: f.fetch, keys: { create: (a) => { made.push(a); return 'other'; }, release: () => undefined } });
    await client.putWithKey('/p', { a: 1 }, 'queued-key-0000000001');
    expect(f.calls[0].init.headers?.['Idempotency-Key']).toBe('queued-key-0000000001');
    expect(f.calls[0].init.method).toBe('PUT');
    expect(made).toEqual([]);
  });
});

describe('ProgressApi.read (API-PRG-02)', () => {
  it('calls GET programme/progress and returns the stage and tip states only', async () => {
    const f = fakeFetch([reply(200, READ)]);
    const out = await new ProgressApi(new ApiClient({ fetch: f.fetch })).read();
    expect(f.calls[0].url).toBe('/api/customer/v1/programme/progress');
    expect(f.calls[0].init.method).toBe('GET');
    expect(out.stages).toEqual([{ stageId: 's1', state: 'open', percent: 40 }]);
    expect(out.next).toEqual({ stageId: 's1', lessonId: 'l3', tipIndex: 1 });
    expect(JSON.stringify(out)).not.toMatch(/Asha|scores|rewards/);
  });
  it('refuses an answer that is not the contract shape', async () => {
    const f = fakeFetch([reply(200, { data: { stages: 'x' } })]);
    await expect(new ProgressApi(new ApiClient({ fetch: f.fetch })).read()).rejects.toMatchObject({ code: 'UNEXPECTED_ANSWER' });
  });
  it('is a path of the contract', () => {
    expect(operation('/api/customer/v1/programme/progress', 'get')?.['x-contract-id']).toBe('API-PRG-02');
  });
});

describe('ProgressApi.save (API-PRG-04)', () => {
  it('is the contract address, method and body', () => {
    const op = operation('/api/customer/v1/programme/lessons/{lessonId}/progress', 'put');
    expect(op?.['x-contract-id']).toBe('API-PRG-04');
    expect(bodyNames(op).sort()).toEqual(['state', 'tipIndex']);
  });
  it('sends PUT with an Idempotency-Key and the state and tip only', async () => {
    const f = fakeFetch([reply(200, SAVED)]);
    const out = await new ProgressApi(new ApiClient({ fetch: f.fetch })).save('l1', { state: 'seen', tipIndex: 2 });
    expect(out).toEqual({ kind: 'saved', answer: SAVED.data });
    expect(f.calls[0].url).toBe('/api/customer/v1/programme/lessons/l1/progress');
    expect(f.calls[0].init.method).toBe('PUT');
    expect(f.calls[0].init.headers?.['Idempotency-Key']).toMatch(/^[A-Za-z0-9_-]{16,64}$/);
    expect(JSON.parse(f.calls[0].init.body ?? '{}')).toEqual({ state: 'seen', tipIndex: 2 });
  });
  it('encodes the lesson id in the address', async () => {
    const f = fakeFetch([reply(200, SAVED)]);
    await new ProgressApi(new ApiClient({ fetch: f.fetch })).save('a/b?c', { state: 'done' });
    expect(f.calls[0].url).toBe('/api/customer/v1/programme/lessons/a%2Fb%3Fc/progress');
  });
  it('sends nothing for a state that is not seen, skipped or done', async () => {
    const f = fakeFetch([]);
    await expect(new ProgressApi(new ApiClient({ fetch: f.fetch })).save('l1', { state: 'x' as never })).rejects.toMatchObject({ code: 'VALIDATION_FAILED' });
    await expect(new ProgressApi(new ApiClient({ fetch: f.fetch })).save('', { state: 'seen' })).rejects.toMatchObject({ code: 'VALIDATION_FAILED' });
    expect(f.calls).toEqual([]);
  });
  it('keeps the same key for a retry after a network failure', async () => {
    const f = fakeFetch([new Error('down'), reply(200, SAVED)]);
    const api = new ProgressApi(new ApiClient({ fetch: f.fetch }));
    await expect(api.save('l1', { state: 'seen' })).rejects.toMatchObject({ code: 'NETWORK_ERROR' });
    await api.save('l1', { state: 'seen' });
    expect(f.calls[1].init.headers?.['Idempotency-Key']).toBe(f.calls[0].init.headers?.['Idempotency-Key']);
  });
  it('passes a refusal of the server on', async () => {
    const f = fakeFetch([reply(404, { error: { code: 'LESSON_NOT_FOUND', message: 'x' } })]);
    await expect(new ProgressApi(new ApiClient({ fetch: f.fetch })).save('l9', { state: 'seen' })).rejects.toBeInstanceOf(ApiError);
  });
  it('hands the step to the offline queue when there is one, and returns what the queue says', async () => {
    const seen: unknown[] = [];
    const queue: AnswerQueue = { add: async (id, body) => { seen.push([id, body]); return { kind: 'kept' }; } };
    const f = fakeFetch([]);
    const out = await new ProgressApi(new ApiClient({ fetch: f.fetch }), queue).save('l1', { state: 'done' });
    expect(out).toEqual({ kind: 'kept' });
    expect(seen).toEqual([['l1', { state: 'done' }]]);
    expect(f.calls).toEqual([]);
  });
  it('send() uses the key it is given', async () => {
    const f = fakeFetch([reply(200, SAVED)]);
    await new ProgressApi(new ApiClient({ fetch: f.fetch })).send('l1', { state: 'seen' }, 'given-key-000000000001');
    expect(f.calls[0].init.headers?.['Idempotency-Key']).toBe('given-key-000000000001');
  });
  it('refuses an answer of the save that is not the contract shape', async () => {
    const f = fakeFetch([reply(200, { data: { lessonId: 1 } })]);
    await expect(new ProgressApi(new ApiClient({ fetch: f.fetch })).save('l1', { state: 'seen' })).rejects.toMatchObject({ code: 'UNEXPECTED_ANSWER' });
  });
});
