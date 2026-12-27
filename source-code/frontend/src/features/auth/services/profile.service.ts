/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/profile.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-06
 * @story US-CUS01-007
 * @contract API-AUTH-10
 * @slice 7  @action new  @kind api
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';
import { isLanguage, type Language } from '@/features/auth/types/auth.types';

const PATH = '/api/customer/v1/auth/profile/language';

/**
 * Class RTM: ST-CUS01-007-FE-06 | US-CUS01-007 | API-AUTH-10 | criteria none of its own (platform controls apply)
 * @class ProfileApi
 * In plain words: Client of API-AUTH-10.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 */
export class ProfileApi {
  constructor(private readonly api: Pick<ApiClient, 'patch'> = getApiClient()) {}

  /** ProfileApi.saveLanguage: PATCH API-AUTH-10 with en or hi; used after sign-in and by the menu (EPIC-CUS-02). */
  async saveLanguage(language: Language): Promise<Language> {
    if (!isLanguage(language)) throw new ApiError(422, 'VALIDATION_FAILED', 'Choose English or Hindi.', [{ name: 'language', message: 'Choose English or Hindi.' }]);
    const data = await this.api.patch<{ language?: unknown } | null>(PATH, { language }, 'saveLanguage');
    if (!data || !isLanguage(data.language)) throw new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');
    return data.language;
  }
}
