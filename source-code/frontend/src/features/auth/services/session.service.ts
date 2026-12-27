/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/services/session.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-007-FE-06
 * @story US-CUS02-007
 * @contract API-AUTH-06, API-AUTH-05
 * @slice 7  @action new  @kind api
 * @hf HF-CUS-20-menu.html  (states: main, hindi-labels, certificate-earned)
 */
import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';
import { isLanguage, type Language } from '@/features/auth/types/auth.types';
import type { DeviceKind } from '@/store/session.store';

const PATH = '/api/customer/v1/auth/session';
const UNEXPECTED = (): ApiError => new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');

/** The session summary the screens need: a name to show as text, the language and the quiet-time limits. No mobile number. */
export interface SessionSummary {
  readonly name: string;
  readonly language: Language;
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
  readonly deviceKind: DeviceKind;
}

const isSeconds = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0;

/**
 * Class RTM: ST-CUS02-007-FE-06 | US-CUS02-007 | API-AUTH-06, API-AUTH-05 | criteria none of its own (platform controls apply)
 * @class SessionApi
 * In plain words: Client of one contract; it calls the shared client and maps the answer.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 */
export class SessionApi {
  constructor(private readonly api: Pick<ApiClient, 'get' | 'post'> = getApiClient()) {}

  /** SessionApi.read: GET API-AUTH-06; keeps name, language, idleSeconds, noticeSeconds and deviceKind only. */
  async read(): Promise<SessionSummary> {
    const d = await this.api.get<Record<string, unknown> | null>(PATH);
    if (!d || typeof d.name !== 'string' || !isLanguage(d.language) || !isSeconds(d.idleSeconds) || !isSeconds(d.noticeSeconds)) throw UNEXPECTED();
    return { name: d.name, language: d.language, idleSeconds: d.idleSeconds, noticeSeconds: d.noticeSeconds, deviceKind: d.deviceKind === 'kiosk' ? 'kiosk' : 'phone' };
  }

  /** SessionApi.end: POST API-AUTH-05 with an Idempotency-Key (added by the shared client); 204; the server clears the cookies. */
  async end(): Promise<void> {
    await this.api.post<void>(`${PATH}/end`, undefined, 'endSession');
  }
}
