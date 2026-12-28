/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/stage-completion.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-011-FE-06
 * @story US-CUS03-011
 * @contract API-PRG-06
 * @slice 11  @action new  @kind api
 * @hf HF-CUS-08-stage-complete.html  (states: awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead)
 */
import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';

export type StageState = 'done' | 'open' | 'locked';
export interface CompletionStage {
  readonly stageId: string;
  readonly name: string;
  readonly state: StageState;
}
export interface StageCompletion {
  readonly stageId: string;
  readonly order: number;
  readonly tipsSeen: number;
  readonly tipsTotal: number;
  readonly stages: readonly CompletionStage[];
  readonly next: { readonly kind: 'stage' | 'assessment' | 'result' | 'certificate'; readonly stageId: string };
  readonly result?: { readonly score: number; readonly passMark: number; readonly passed: boolean; readonly total?: number };
  readonly firstName?: string;
}
/** What a read gives: the summary, or 'not complete' (409). */
export type CompletionRead = { readonly kind: 'summary'; readonly summary: StageCompletion } | { readonly kind: 'not-complete' };

export const completionPath = (stageId: string): string => `/api/customer/v1/programme/stages/${encodeURIComponent(stageId)}/completion`;

const UNEXPECTED = (): ApiError => new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');
const rec = (v: unknown): Record<string, unknown> => {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) throw UNEXPECTED();
  return v as Record<string, unknown>;
};
const text = (v: unknown): string => { if (typeof v !== 'string') throw UNEXPECTED(); return v; };
const num = (v: unknown): number => { if (typeof v !== 'number' || !Number.isFinite(v)) throw UNEXPECTED(); return v; };
const oneOf = <T extends string>(v: unknown, list: readonly T[]): T => { if (!list.includes(v as T)) throw UNEXPECTED(); return v as T; };

function toResult(v: unknown): NonNullable<StageCompletion['result']> {
  const r = rec(v);
  if (typeof r.passed !== 'boolean') throw UNEXPECTED();
  return { score: num(r.score), passMark: num(r.passMark), passed: r.passed, ...(r.total === undefined ? {} : { total: num(r.total) }) };
}

/** Reads the fields the screen uses; a field of the wrong kind is refused. */
function toCompletion(data: unknown): StageCompletion {
  const d = rec(data);
  if (!Array.isArray(d.stages)) throw UNEXPECTED();
  const next = rec(d.next);
  return {
    stageId: text(d.stageId), order: num(d.order), tipsSeen: num(d.tipsSeen), tipsTotal: num(d.tipsTotal),
    stages: d.stages.map((v) => { const s = rec(v); return { stageId: text(s.stageId), name: text(s.name), state: oneOf(s.state, ['done', 'open', 'locked'] as const) }; }),
    next: { kind: oneOf(next.kind, ['stage', 'assessment', 'result', 'certificate'] as const), stageId: text(next.stageId) },
    ...(d.result === undefined ? {} : { result: toResult(d.result) }),
    ...(d.assistant === undefined ? {} : { firstName: text(rec(d.assistant).firstName) }),
  };
}

/**
 * Class RTM: ST-CUS03-011-FE-06 | US-CUS03-011 | API-PRG-06 | criteria none of its own (platform controls apply)
 * @class StageCompletionClient
 * In plain words: Client of one contract; it calls the shared client and maps the answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageCompletionClient {
  constructor(private readonly api: Pick<ApiClient, 'get'> = getApiClient()) {}

  /** GET API-PRG-06 for the stage; a 409 is returned as 'not complete'. */
  async getCompletion(stageId: string): Promise<CompletionRead> {
    try {
      return { kind: 'summary', summary: toCompletion(await this.api.get<unknown>(completionPath(stageId))) };
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) return { kind: 'not-complete' };
      throw e;
    }
  }
}
