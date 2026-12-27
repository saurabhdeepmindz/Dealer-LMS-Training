/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/registration.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-008-FE-07
 * @story US-CUS01-008
 * @contract API-AUTH-01
 * @slice 8  @action new  @kind api
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';
import type { Language, RegisterAnswer } from '@/features/auth/types/auth.types';

const PATH = '/api/customer/v1/auth/register';

export interface RegisterRequest {
  readonly name: string;
  readonly mobile: string;
  readonly dealerToken: string;
  readonly language: Language;
  readonly consent: { readonly learningRecord: true; readonly messages: boolean; readonly improveLessons: boolean };
}

/**
 * Class RTM: ST-CUS01-008-FE-07 | US-CUS01-008 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class RegistrationApi
 * In plain words: Client of API-AUTH-01.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 */
export class RegistrationApi {
  constructor(private readonly api: Pick<ApiClient, 'post'> = getApiClient()) {}

  /** RegistrationApi.register: POST API-AUTH-01; returns the registration handle and whether the number is already registered. */
  async register(input: RegisterRequest): Promise<RegisterAnswer> {
    const body = {
      name: input.name,
      mobile: input.mobile,
      dealerToken: input.dealerToken,
      language: input.language,
      consent: { learningRecord: true, messages: input.consent.messages, improveLessons: input.consent.improveLessons },
    };
    const data = await this.api.post<{ registrationId?: unknown; alreadyRegistered?: unknown } | null>(PATH, body, 'register');
    if (!data || typeof data.registrationId !== 'string' || data.registrationId === '') throw new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');
    return { registrationId: data.registrationId, alreadyRegistered: data.alreadyRegistered === true };
  }
}
