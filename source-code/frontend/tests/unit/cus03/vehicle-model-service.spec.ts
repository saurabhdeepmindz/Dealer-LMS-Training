/**
 * @file    vehicle-model-service.spec.ts
 * @module  Frontend
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-FE-07
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the vehicle model client reads API-PRG-05 through the shared client with the page size, the cursor and the search as query values, keeps only the id, the name and the covered flag, and refuses an answer that is not a list of models.
 */
import { ApiClient, ApiError, type FetchInit, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { VehicleModelClient, VEHICLE_MODELS_PATH } from '@/features/programme/services/vehicle-model.service';
import { operation } from '../cus01/support/contract';

interface Call { url: string; init: FetchInit }
function fake(answers: Array<FetchResponse | Error>): { fetch: FetchLike; calls: Call[] } {
  const calls: Call[] = [];
  let i = 0;
  return { calls, fetch: async (url, init) => { calls.push({ url, init }); const a = answers[Math.min(i++, answers.length - 1)] as FetchResponse | Error; if (a instanceof Error) throw a; return a; } };
}
const ok = (data: unknown): FetchResponse => ({ status: 200, json: async () => ({ data }) });
const fail = (status: number): FetchResponse => ({ status, json: async () => ({ error: { code: 'X', message: 'Fixed text.' } }) });
const PAGE = { models: [{ modelId: 'm1', name: 'City 100', covered: true }, { modelId: 'm2', name: 'Trail 200', covered: false }], nextCursor: '2' };
const client = (f: ReturnType<typeof fake>): VehicleModelClient => new VehicleModelClient(new ApiClient({ fetch: f.fetch }));

describe('VehicleModelClient.listModels', () => {
  it('reads the address and method the contract lists for API-PRG-05', async () => {
    const op = operation('/api/customer/v1/programme/vehicle-models', 'get');
    expect(op?.['x-contract-id']).toBe('API-PRG-05');
    const f = fake([ok(PAGE)]);
    await client(f).listModels();
    expect(VEHICLE_MODELS_PATH).toBe('/api/customer/v1/programme/vehicle-models');
    expect(f.calls[0]!.url).toBe(VEHICLE_MODELS_PATH);
    expect(f.calls[0]!.init.method).toBe('GET');
    expect(f.calls[0]!.init.credentials).toBe('include');
  });
  it('sends the page size, the cursor and the search as query values, encoded', async () => {
    const f = fake([ok(PAGE)]);
    await client(f).listModels({ limit: 20, cursor: '2', search: 'city 1' });
    expect(f.calls[0]!.url).toBe(`${VEHICLE_MODELS_PATH}?limit=20&cursor=2&search=city%201`);
  });
  it('gives the models with id, name and covered flag, and the next cursor', async () => {
    const page = await client(fake([ok(PAGE)])).listModels();
    expect(page).toEqual(PAGE);
    expect((await client(fake([ok({ models: [], nextCursor: null })])).listModels()).nextCursor).toBeNull();
  });
  it('refuses an answer with a missing field, a field outside the list or a wrong kind', async () => {
    const bad: unknown[] = [
      { models: PAGE.models },
      { ...PAGE, total: 2 },
      { models: [{ modelId: 'm1', name: 'A' }], nextCursor: null },
      { models: [{ modelId: 'm1', name: 'A', covered: 'yes' }], nextCursor: null },
      { models: [{ modelId: 'm1', name: 'A', covered: true, owner: 'x' }], nextCursor: null },
      { models: 'x', nextCursor: null },
      { models: [], nextCursor: 5 },
      null,
    ];
    for (const data of bad) {
      const e = await client(fake([ok(data)])).listModels().catch((x: unknown) => x);
      expect([e instanceof ApiError, (e as ApiError).code]).toEqual([true, 'UNEXPECTED_ANSWER']);
    }
  });
  it('refuses a page size outside 1 to 100 and a search over 50 characters before any call is made', async () => {
    const f = fake([ok(PAGE)]);
    for (const q of [{ limit: 0 }, { limit: 101 }, { limit: 1.5 }, { search: 'a'.repeat(51) }]) {
      const e = await client(f).listModels(q).catch((x: unknown) => x);
      expect([e instanceof ApiError, (e as ApiError).status]).toEqual([true, 422]);
    }
    expect(f.calls).toHaveLength(0);
    await client(f).listModels({ limit: 100, search: 'a'.repeat(50) });
    expect(f.calls).toHaveLength(1);
  });
  it('throws the standard error for a refusal of the server (422, 403)', async () => {
    for (const status of [403, 422]) {
      const e = await client(fake([fail(status)])).listModels().catch((x: unknown) => x);
      expect([e instanceof ApiError, (e as ApiError).status]).toEqual([true, status]);
    }
  });
});
