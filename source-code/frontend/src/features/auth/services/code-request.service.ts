/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/code-request.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-008-FE-08
 * @story US-CUS01-008
 * @contract API-AUTH-02
 * @slice 8  @action new  @kind api
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';
import type { CodeRequestAnswer } from '@/features/auth/types/auth.types';

const PATH = '/api/customer/v1/auth/code/request';

/**
 * Class RTM: ST-CUS01-008-FE-08 | US-CUS01-008 | API-AUTH-02 | criteria none of its own (platform controls apply)
 * @class CodeRequestApi
 * In plain words: Client of API-AUTH-02.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 */
export class CodeRequestApi {
  constructor(private readonly api: Pick<ApiClient, 'post'> = getApiClient()) {}

  /** CodeRequestApi.request: POST API-AUTH-02 with the registration handle; returns the resend seconds and the masked number. */
  async request(registrationId: string): Promise<CodeRequestAnswer> {
    if (!registrationId) throw new ApiError(422, 'VALIDATION_FAILED', 'Register first.', [{ name: 'registrationId', message: 'Register first.' }]);
    const data = await this.api.post<{ resendAfterSeconds?: unknown; maskedMobile?: unknown } | null>(PATH, { registrationId }, 'requestCode');
    const seconds = data?.resendAfterSeconds;
    if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds < 0 || typeof data?.maskedMobile !== 'string') {
      throw new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');
    }
    return { resendAfterSeconds: Math.floor(seconds), maskedMobile: data.maskedMobile };
  }
}
