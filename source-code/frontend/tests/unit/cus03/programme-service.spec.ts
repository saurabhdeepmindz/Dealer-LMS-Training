/**
 * @file    programme-service.spec.ts
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-11
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the programme client reads API-PRG-01 through the shared client with the entity tag, keeps the list a 304 says is still good, keeps only the fields of the contract, and refuses an answer that is not the programme.
 */
import { ApiClient, ApiError, type FetchInit, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { ProgrammeClient, PROGRAMME_PATH } from '@/features/programme/services/programme.service';
import { operation } from '../cus01/support/contract';

interface Call { url: string; init: FetchInit }
function fake(answers: Array<FetchResponse | Error>): { fetch: FetchLike; calls: Call[] } {
  const calls: Call[] = [];
  let i = 0;
  return { calls, fetch: async (url, init) => { calls.push({ url, init }); const a = answers[Math.min(i++, answers.length - 1)] as FetchResponse | Error; if (a instanceof Error) throw a; return a; } };
}
const tagged = (data: unknown, etag: string | null = '"v3"'): FetchResponse => ({ status: 200, json: async () => ({ data }), headers: { get: (n: string) => (n.toLowerCase() === 'etag' ? etag : null) } });
const notModified: FetchResponse = { status: 304, json: async () => ({}), headers: { get: () => null } };
const fail = (status: number, code: string): FetchResponse => ({ status, json: async () => ({ error: { code, message: 'Fixed text.' } }) });
const STAGE = (id: string, order: number, extra: Record<string, unknown> = {}) => ({ stageId: id, name: `Stage ${id}`, order, hidden: false, parts: [{ partId: `${id}-1`, name: 'Part one', order: 1 }], ...extra });
const DATA = { version: 3, unlockInOrder: true, stages: [STAGE('b', 2), STAGE('a', 1, { minutes: 5 })], modules: [] };

describe('ProgrammeClient.getProgramme', () => {
  it('reads the address and method the contract lists for API-PRG-01', async () => {
    const op = operation('/api/customer/v1/programme', 'get');
    expect(op?.['x-contract-id']).toBe('API-PRG-01');
    const f = fake([tagged(DATA)]);
    await new ProgrammeClient(new ApiClient({ fetch: f.fetch })).getProgramme();
    expect(PROGRAMME_PATH).toBe('/api/customer/v1/programme');
    expect(f.calls[0]!.url).toBe(PROGRAMME_PATH);
    expect(f.calls[0]!.init.method).toBe('GET');
    expect(f.calls[0]!.init.credentials).toBe('include');
  });
  it('gives the stages in the tenant order and keeps the minutes when the server gives them', async () => {
    const f = fake([tagged(DATA)]);
    const p = await new ProgrammeClient(new ApiClient({ fetch: f.fetch })).getProgramme();
    expect(p.stages.map((s) => s.stageId)).toEqual(['a', 'b']);
    expect(p.stages[0]!.minutes).toBe(5);
    expect(p.unlockInOrder).toBe(true);
  });
  it('sends no tag the first time, sends the tag the second time and keeps the cached list on a 304', async () => {
    const f = fake([tagged(DATA), notModified]);
    const client = new ProgrammeClient(new ApiClient({ fetch: f.fetch }));
    const first = await client.getProgramme();
    const second = await client.getProgramme();
    expect(f.calls[0]!.init.headers['If-None-Match']).toBeUndefined();
    expect(f.calls[1]!.init.headers['If-None-Match']).toBe('"v3"');
    expect(second).toEqual(first);
  });
  it('takes the new list and the new tag when the server answers 200 again', async () => {
    const f = fake([tagged(DATA), tagged({ ...DATA, version: 4, stages: [STAGE('z', 1)] }, '"v4"'), notModified]);
    const client = new ProgrammeClient(new ApiClient({ fetch: f.fetch }));
    await client.getProgramme();
    expect((await client.getProgramme()).stages.map((s) => s.stageId)).toEqual(['z']);
    await client.getProgramme();
    expect(f.calls[2]!.init.headers['If-None-Match']).toBe('"v4"');
  });
  it('keeps only the fields of the contract: a field outside the list is dropped, never shown', async () => {
    const f = fake([tagged({ ...DATA, customerName: 'Amit', stages: [STAGE('a', 1, { state: 'open', mobile: '9876543210' })] })]);
    const p = await new ProgrammeClient(new ApiClient({ fetch: f.fetch })).getProgramme();
    expect(JSON.stringify(p)).not.toMatch(/Amit|9876543210|state/);
  });
  it('refuses an answer that is not the programme with the fixed unexpected-answer error', async () => {
    for (const bad of [null, 'x', { version: 1 }, { ...DATA, stages: [{ stageId: 'a' }] }, { ...DATA, unlockInOrder: 'yes' }]) {
      const err = await new ProgrammeClient(new ApiClient({ fetch: fake([tagged(bad)]).fetch })).getProgramme().catch((e: unknown) => e);
      expect(err).toMatchObject({ status: 200, code: 'UNEXPECTED_ANSWER' });
    }
  });
  it('refuses a 304 when there is nothing cached', async () => {
    const err = await new ProgrammeClient(new ApiClient({ fetch: fake([notModified]).fetch })).getProgramme().catch((e: unknown) => e);
    expect(err).toMatchObject({ code: 'UNEXPECTED_ANSWER' });
  });
  it('passes the standard errors on as they are (401 goes to the session-ended handler through the shared client)', async () => {
    const ended = vi.fn();
    const err = await new ProgrammeClient(new ApiClient({ fetch: fake([fail(401, 'SESSION_EXPIRED'), fail(401, 'REFRESH_REUSED')]).fetch, onSessionEnded: ended })).getProgramme().catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(ended).toHaveBeenCalledTimes(1);
    const net = await new ProgrammeClient(new ApiClient({ fetch: fake([new Error('down')]).fetch })).getProgramme().catch((e: unknown) => e);
    expect(net).toMatchObject({ code: 'NETWORK_ERROR' });
  });
  it('works without a tag header on the answer (the next read then sends none)', async () => {
    const f = fake([tagged(DATA, null), tagged(DATA, null)]);
    const client = new ProgrammeClient(new ApiClient({ fetch: f.fetch }));
    await client.getProgramme(); await client.getProgramme();
    expect(f.calls[1]!.init.headers['If-None-Match']).toBeUndefined();
  });
});

describe('ApiClient.getTagged', () => {
  it('renews the token once on a 401 and repeats the tagged read', async () => {
    const f = fake([fail(401, 'SESSION_EXPIRED'), { status: 204, json: async () => ({}) }, tagged({ fine: true })]);
    const out = await new ApiClient({ fetch: f.fetch }).getTagged<{ fine: boolean }>('/api/customer/v1/programme', '"v1"');
    expect(out).toEqual({ status: 200, data: { fine: true }, etag: '"v3"' });
    expect(f.calls.map((c) => c.url)).toEqual(['/api/customer/v1/programme', '/api/customer/v1/auth/token/refresh', '/api/customer/v1/programme']);
    expect(f.calls[2]!.init.headers['If-None-Match']).toBe('"v1"');
  });
  it('answers a 304 without data', async () => {
    expect(await new ApiClient({ fetch: fake([notModified]).fetch }).getTagged('/api/customer/v1/programme', '"v1"')).toEqual({ status: 304 });
  });
});
