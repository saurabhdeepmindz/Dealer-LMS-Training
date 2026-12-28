/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/entry.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-007-FE-05
 * @story US-CUS01-007
 * @contract API-AUTH-09
 * @slice 7  @action new  @kind api
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-05 | US-CUS01-007 | API-AUTH-09 | criteria none of its own (platform controls apply)
 * @class EntryApi
 * In plain words: Client of API-AUTH-09.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class EntryApi {

  /**
   * @story US-CUS01-007  @contract API-AUTH-09  @subtask ST-CUS01-007-FE-05
   * In plain words: asks for the entry
   * @dependencies ApiClient (ST-CUS01-007-FE-12)
   */
  resolve(): void {
    // TODO: GET /api/customer/v1/auth/entry through ApiClient with the dealer token and language;
    //       return look, dealer name and state.
  }
}

<mark class="fix">// @fix DEF-CUS-007
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/entry.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-05
 * @story US-CUS01-007
 * @contract API-AUTH-09
 * @slice 7  @action new  @kind api
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';
import { cleanLook } from '@/providers/tenant.provider';
import { isEntryState, isLanguage, type EntryAnswer } from '@/features/auth/types/auth.types';

const PATH = '/api/customer/v1/auth/entry';
const HIDDEN = /[\u0000-\u001f\u007f-\u009f\u200e\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g;

function unexpected(): ApiError {
  return new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');
}

/**
 * Class RTM: ST-CUS01-007-FE-05 | US-CUS01-007 | API-AUTH-09 | criteria none of its own (platform controls apply)
 * @class EntryApi
 * In plain words: Client of API-AUTH-09.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 */
export class EntryApi {
  constructor(private readonly api: Pick<ApiClient, 'get'> = getApiClient()) {}

  /** EntryApi.resolve: GET API-AUTH-09 with the dealer token and the language; returns the state, the look and the dealer name. */
  async resolve(params: { dealerToken: string; language?: string }): Promise<EntryAnswer> {
    const query: Record<string, string> = { dealerToken: params.dealerToken };
    if (params.language) query.language = params.language;
<mark class="fix">// @fix DEF-CUS-007
<del>    const data = (await this.api.get<unknown>(PATH, query)) as { state?: unknown; language?: unknown; tenant?: unknown; dealer?: { name?: unknown } } | null;</del>
    const data = (await this.api.get<unknown>(PATH, query)) as { state?: unknown; language?: unknown; tenant?: unknown; dealer?: { name?: unknown }; device?: unknown } | null;
</mark>
    if (!data || typeof data !== 'object' || !isEntryState(data.state) || typeof data.dealer?.name !== 'string') throw unexpected();
    return {
      state: data.state,
      language: isLanguage(data.language) ? data.language : 'en',
      tenant: cleanLook(data.tenant),
      dealerName: data.dealer.name.replace(HIDDEN, '').trim().slice(0, 120),
<mark class="fix">// @fix DEF-CUS-007
      ...(data.device === 'kiosk' ? { kiosk: true } : {}),
</mark>
    };
  }
}

</mark>
