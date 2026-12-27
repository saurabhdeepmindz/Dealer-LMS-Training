/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/consent.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-009-FE-06
 * @story US-CUS01-009
 * @contract API-AUTH-08, API-AUTH-07
 * @slice 9  @action new  @kind api
 * @hf HF-CUS-03-consent.html  (states: main, hindi-text, full-text-failed-to-load)
 */

/**
 * Class RTM: ST-CUS01-009-FE-06 | US-CUS01-009 | API-AUTH-08, API-AUTH-07 | criteria none of its own (platform controls apply)
 * @class ConsentApi
 * In plain words: Client of API-AUTH-08 and API-AUTH-07.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 */
import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';
import type { ConsentNotice, Language } from '@/features/auth/types/auth.types';

const NOTICE_PATH = '/api/customer/v1/auth/consent-notice';
const WITHDRAW_PATH = '/api/customer/v1/auth/consent/withdraw';
const HIDDEN = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200e\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g;

function unexpected(): ApiError {
  return new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');
}

function clean(value: unknown): string | null {
  return typeof value === 'string' ? value.replace(HIDDEN, '').trim() : null;
}

function cleanChoice(raw: unknown): ConsentNotice['choices'][number] | null {
  const c = raw as { key?: unknown; required?: unknown; label?: unknown; text?: unknown } | null;
  const key = clean(c?.key);
  const label = clean(c?.label);
  const text = clean(c?.text);
  if (!c || !key || label === null || text === null) return null;
  return { key, required: c.required === true, label, text };
}

/**
 * Class RTM: ST-CUS01-009-FE-06 | US-CUS01-009 | API-AUTH-08, API-AUTH-07 | criteria none of its own (platform controls apply)
 * @class ConsentApi
 * In plain words: Client of API-AUTH-08 and API-AUTH-07.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConsentApi {
  constructor(private readonly api: Pick<ApiClient, 'get' | 'post'> = getApiClient()) {}

  /** ConsentApi.notice: GET API-AUTH-08 in the chosen language; returns summary, choices, never-kept note, full text and version. */
  async notice(language: Language): Promise<ConsentNotice> {
    const data = (await this.api.get<unknown>(NOTICE_PATH, { language: language === 'hi' ? 'hi' : 'en' })) as Record<string, unknown> | null;
    const summary = clean(data?.summary);
    const neverKept = clean(data?.neverKept);
    const fullText = clean(data?.fullText);
    const version = clean(data?.noticeVersion);
    if (!data || typeof data !== 'object' || summary === null || neverKept === null || fullText === null || version === null || !Array.isArray(data.choices)) throw unexpected();
    const choices = data.choices.map(cleanChoice).filter((c): c is ConsentNotice['choices'][number] => c !== null);
    return { noticeVersion: version, language: clean(data.language) ?? language, summary, choices, neverKept, fullText };
  }

  /** ConsentApi.withdraw: POST API-AUTH-07 with the two booleans (the contract has a POST); called by the menu (EPIC-CUS-02). */
  async withdraw(values: { messages: boolean; improveLessons: boolean }): Promise<void> {
    if (typeof values?.messages !== 'boolean' || typeof values?.improveLessons !== 'boolean') {
      throw new ApiError(422, 'VALIDATION_FAILED', 'Choose yes or no.', [{ name: 'consent', message: 'Choose yes or no.' }]);
    }
    await this.api.post(WITHDRAW_PATH, { messages: values.messages, improveLessons: values.improveLessons }, 'withdrawConsent');
  }
}
