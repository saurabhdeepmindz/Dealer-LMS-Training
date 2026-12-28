/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/vehicle-model.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-010-FE-07
 * @story US-CUS03-010
 * @contract API-PRG-05
 * @slice 10  @action new  @kind api
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */

import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';

export const VEHICLE_MODELS_PATH = '/api/customer/v1/programme/vehicle-models';
const UNEXPECTED = (): ApiError => new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');
const BAD = (name: string): ApiError => new ApiError(422, 'VALIDATION_FAILED', 'Some details are not right.', [{ name, message: 'Not valid.' }]);

export interface VehicleModel { readonly modelId: string; readonly name: string; readonly covered: boolean }
export interface VehicleModelPage { readonly models: readonly VehicleModel[]; readonly nextCursor: string | null }
export interface VehicleModelQuery { readonly limit?: number; readonly cursor?: string; readonly search?: string }

const rec = (v: unknown): Record<string, unknown> | null => (typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : null);
const exactly = (o: Record<string, unknown>, keys: readonly string[]): boolean => Object.keys(o).length === keys.length && keys.every((k) => k in o);

function toModel(v: unknown): VehicleModel {
  const m = rec(v);
  if (!m || !exactly(m, ['modelId', 'name', 'covered']) || typeof m.modelId !== 'string' || typeof m.name !== 'string' || typeof m.covered !== 'boolean') throw UNEXPECTED();
  return { modelId: m.modelId, name: m.name, covered: m.covered };
}

/** Only the models (id, name, covered flag) and the next cursor are accepted; any other field, or a field of the wrong kind, is refused. */
function toPage(data: unknown): VehicleModelPage {
  const d = rec(data);
  if (!d || !exactly(d, ['models', 'nextCursor']) || !Array.isArray(d.models)) throw UNEXPECTED();
  if (d.nextCursor !== null && typeof d.nextCursor !== 'string') throw UNEXPECTED();
  return { models: d.models.map(toModel), nextCursor: d.nextCursor };
}

function toQuery(q: VehicleModelQuery): Record<string, string> {
  const out: Record<string, string> = {};
  if (q.limit !== undefined) {
    if (!Number.isInteger(q.limit) || q.limit < 1 || q.limit > 100) throw BAD('limit');
    out.limit = String(q.limit);
  }
  if (q.cursor !== undefined) out.cursor = q.cursor;
  if (q.search !== undefined) {
    if (q.search.length > 50) throw BAD('search');
    out.search = q.search;
  }
  return out;
}

/**
 * Class RTM: ST-CUS03-010-FE-07 | US-CUS03-010 | API-PRG-05 | criteria none of its own (platform controls apply)
 * @class VehicleModelClient
 * In plain words: Client of one contract; it calls the shared client and maps the answer. It lists the vehicle models of the tenant (id, name, covered flag) with a page size,
 * a cursor and a search, keeps only those fields and refuses an answer that is not a list of models.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VehicleModelClient {
  constructor(private readonly api: Pick<ApiClient, 'get'> = getApiClient()) {}

  /** VehicleModelClient.listModels: GET API-PRG-05 with a page size (1 to 100), a cursor and a search (up to 50 characters). */
  async listModels(query: VehicleModelQuery = {}): Promise<VehicleModelPage> {
    return toPage(await this.api.get<unknown>(VEHICLE_MODELS_PATH, toQuery(query)));
  }
}
