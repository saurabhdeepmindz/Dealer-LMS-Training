/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/programme/services/progress.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-011-FE-04
 * @story US-CUS02-011
 * @contract API-PRG-02, API-PRG-04
 * @slice 11  @action new  @kind api
 * @hf   (states: )
 */
import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';

const BASE = '/api/customer/v1/programme';
const STATES = ['seen', 'skipped', 'done'] as const;
const UNEXPECTED = (): ApiError => new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');

export type StepState = (typeof STATES)[number];
export interface StepBody { readonly state: StepState; readonly tipIndex?: number }
export interface SaveAnswer { readonly lessonId: string; readonly state: string; readonly tipIndex: number; readonly savedAt: string; readonly stageState: string }
export interface StageView { readonly stageId: string; readonly state: 'done' | 'open' | 'locked'; readonly percent: number }
export interface NextStep { readonly stageId: string; readonly lessonId: string; readonly tipIndex: number }
/** Stage and tip states only: no score, reward or name. */
export interface ProgressView {
  readonly percent: number;
  readonly stagesStarted: number;
  readonly stagesTotal: number;
  readonly lessonsDone: number;
  readonly lessonsTotal: number;
  readonly stages: readonly StageView[];
  readonly next: NextStep | null;
  readonly certificateEarned: boolean;
}

/** What a save gives back: saved, kept on the device for later, or refused by the platform (dropped). */
export type SaveOutcome =
  | { readonly kind: 'saved'; readonly answer: SaveAnswer }
  | { readonly kind: 'kept' }
  | { readonly kind: 'dropped'; readonly error: ApiError };

/** The offline queue as ProgressApi sees it (a port, so the two classes do not import each other). */
export interface AnswerQueue {
  add(lessonId: string, body: StepBody): Promise<SaveOutcome>;
}

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const isStr = (v: unknown): v is string => typeof v === 'string' && v.length > 0;

function toView(data: unknown): ProgressView {
  const d = data as Record<string, unknown> | null;
  if (!d || typeof d !== 'object' || !Array.isArray(d.stages)) throw UNEXPECTED();
  const stages = d.stages.map((s: Record<string, unknown>) => ({ stageId: s?.stageId, state: s?.state, percent: s?.percent }));
  const ok = stages.every((s) => isStr(s.stageId) && ['done', 'open', 'locked'].includes(String(s.state)) && isNum(s.percent));
  const n = d.next as Record<string, unknown> | null;
  const nextOk = n === null || (!!n && isStr(n.stageId) && isStr(n.lessonId) && isNum(n.tipIndex));
  if (!ok || !nextOk || ![d.percent, d.stagesStarted, d.stagesTotal, d.lessonsDone, d.lessonsTotal].every(isNum) || typeof d.certificateEarned !== 'boolean') throw UNEXPECTED();
  return {
    percent: d.percent as number, stagesStarted: d.stagesStarted as number, stagesTotal: d.stagesTotal as number,
    lessonsDone: d.lessonsDone as number, lessonsTotal: d.lessonsTotal as number,
    stages: stages as unknown as StageView[],
    next: n === null ? null : { stageId: n.stageId as string, lessonId: n.lessonId as string, tipIndex: n.tipIndex as number },
    certificateEarned: d.certificateEarned,
  };
}

function toAnswer(data: unknown): SaveAnswer {
  const d = data as Record<string, unknown> | null;
  if (!d || !isStr(d.lessonId) || !isStr(d.state) || !isNum(d.tipIndex) || !isStr(d.savedAt) || !isStr(d.stageState)) throw UNEXPECTED();
  return { lessonId: d.lessonId, state: d.state, tipIndex: d.tipIndex, savedAt: d.savedAt, stageState: d.stageState };
}

function checkStep(lessonId: string, body: StepBody): void {
  const bad = (field: string): ApiError => new ApiError(422, 'VALIDATION_FAILED', 'Some details are not right.', [{ name: field, message: 'Not valid.' }]);
  if (!isStr(lessonId)) throw bad('lessonId');
  if (!body || !STATES.includes(body.state)) throw bad('state');
  if (body.tipIndex !== undefined && !(Number.isInteger(body.tipIndex) && body.tipIndex >= 0)) throw bad('tipIndex');
}

const pathOf = (lessonId: string): string => `${BASE}/lessons/${encodeURIComponent(lessonId)}/progress`;
const bodyOf = (b: StepBody): Record<string, unknown> => (b.tipIndex === undefined ? { state: b.state } : { state: b.state, tipIndex: b.tipIndex });

/**
 * Class RTM: ST-CUS02-011-FE-04 | US-CUS02-011 | API-PRG-02, API-PRG-04 | criteria none of its own (platform controls apply)
 * @class ProgressApi
 * In plain words: The one client of the two progress contracts; the lesson, home and quiz screens call it.
 * @dependencies OfflineAnswerQueue (ST-CUS02-011-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressApi {
  constructor(
    private readonly api: Pick<ApiClient, 'get' | 'put' | 'putWithKey'> = getApiClient(),
    private readonly queue?: AnswerQueue,
  ) {}

  /** GET API-PRG-02 through the shared client; stage and tip states only. */
  async read(): Promise<ProgressView> {
    return toView(await this.api.get<unknown>(`${BASE}/progress`));
  }

  /** PUT API-PRG-04: with a queue the queue decides (send now, or keep for later); without one the step is sent and a failure is thrown. */
  async save(lessonId: string, body: StepBody): Promise<SaveOutcome> {
    checkStep(lessonId, body);
    if (this.queue) return this.queue.add(lessonId, body);
    const data = await this.api.put<unknown>(pathOf(lessonId), bodyOf(body), `progress:${lessonId}`);
    return { kind: 'saved', answer: toAnswer(data) };
  }

  /** One send with a key made earlier; never queues (the queue calls this). */
  async send(lessonId: string, body: StepBody, key: string): Promise<SaveAnswer> {
    checkStep(lessonId, body);
    return toAnswer(await this.api.putWithKey<unknown>(pathOf(lessonId), bodyOf(body), key));
  }
}
