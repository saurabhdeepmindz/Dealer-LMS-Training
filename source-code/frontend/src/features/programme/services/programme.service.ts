/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/programme.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-11
 * @story US-CUS03-008
 * @contract API-PRG-01
 * @slice 8  @action new  @kind api
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';
import { isProgramme, type Programme } from '@/features/programme/types/programme.types';

export const PROGRAMME_PATH = '/api/customer/v1/programme';
const UNEXPECTED = (): ApiError => new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');
const rec = (v: unknown): Record<string, unknown> => (typeof v === 'object' && v !== null ? (v as Record<string, unknown>) : {});

/** Only the fields of the contract; anything else on the answer is dropped, then the picked programme is checked. */
function toProgramme(data: unknown): Programme {
  const d = rec(data);
  const stages = Array.isArray(d.stages) ? d.stages.map((s: unknown) => {
    const r = rec(s);
    const parts = Array.isArray(r.parts) ? r.parts.map((p: unknown) => ({ partId: rec(p).partId, name: rec(p).name, order: rec(p).order })) : r.parts;
    return { stageId: r.stageId, name: r.name, order: r.order, ...(r.minutes !== undefined ? { minutes: r.minutes } : {}), hidden: r.hidden, parts };
  }) : d.stages;
  const picked = { version: d.version, unlockInOrder: d.unlockInOrder, stages, modules: d.modules };
  if (!isProgramme(picked)) throw UNEXPECTED();
  return { ...picked, stages: [...picked.stages].sort((a, b) => a.order - b.order) };
}

/**
 * Class RTM: ST-CUS03-008-FE-11 | US-CUS03-008 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class ProgrammeClient
 * In plain words: Client of one contract; it calls the shared client and maps the answer. The programme is the same for every customer of the tenant, so the client keeps
 * the last list and its entity tag in memory (this object only, nothing on the device) and a 304 answer keeps that list.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeClient {
  private cached: { readonly etag: string | undefined; readonly programme: Programme } | null = null;

  constructor(private readonly api: Pick<ApiClient, 'getTagged'> = getApiClient()) {}

  /** ProgrammeClient.getProgramme: GET API-PRG-01 with the entity tag; a 304 keeps the cached list; the stages come in the tenant's order. */
  async getProgramme(): Promise<Programme> {
    const answer = await this.api.getTagged<unknown>(PROGRAMME_PATH, this.cached?.etag);
    if (answer.status === 304) {
      if (!this.cached) throw UNEXPECTED();
      return this.cached.programme;
    }
    const programme = toProgramme(answer.data);
    this.cached = { etag: answer.etag, programme };
    return programme;
  }
}
