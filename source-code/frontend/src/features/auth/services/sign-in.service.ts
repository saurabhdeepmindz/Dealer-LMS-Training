/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/sign-in.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-010-FE-07
 * @story US-CUS01-010
 * @contract API-AUTH-03
 * @slice 10  @action new  @kind api
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

import { ApiError, getApiClient, type ApiClient } from '@/lib/api-client';
import { CodeSchema } from '@/features/auth/schemas/codeSchema';
import { isLanguage, type SignedInAnswer } from '@/features/auth/types/auth.types';

const PATH = '/api/customer/v1/auth/code/verify';
/** The pause after five wrong tries, as the HF page says, used when the server gives no time. */
const DEFAULT_LOCK_SECONDS = 900;

export type VerifyResult =
  | { readonly kind: 'signed-in'; readonly answer: SignedInAnswer }
  | { readonly kind: 'wrong'; readonly triesLeft?: number }
  | { readonly kind: 'expired' }
  | { readonly kind: 'locked'; readonly retryAfterSeconds: number }
  | { readonly kind: 'rate-limited'; readonly retryAfterSeconds: number };

const unexpected = (): ApiError => new ApiError(200, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.');

/**
 * Class RTM: ST-CUS01-010-FE-07 | US-CUS01-010 | API-AUTH-03 | criteria none of its own (platform controls apply)
 * @class SignInApi
 * In plain words: Client of API-AUTH-03.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 */
export class SignInApi {
  constructor(
    private readonly api: Pick<ApiClient, 'post'> = getApiClient(),
    private readonly now: () => number = () => Date.now(),
  ) {}

  /** SignInApi.verify: POST API-AUTH-03 with the registration handle and the six digits; CODE_WRONG, CODE_EXPIRED and CODE_LOCKED become states. */
  async verify(input: { registrationId: string; code: string }): Promise<VerifyResult> {
    const parsed = new CodeSchema().parse(input.code);
    if (!parsed.ok || !input.registrationId) {
      throw new ApiError(422, 'VALIDATION_FAILED', 'Enter the six digits.', [{ name: parsed.ok ? 'registrationId' : 'code', message: 'Enter the six digits.' }]);
    }
    try {
      const data = await this.api.post<Record<string, unknown> | null>(PATH, { registrationId: input.registrationId, code: parsed.code }, 'verifyCode');
      return { kind: 'signed-in', answer: this.answer(data) };
    } catch (error) {
      return this.state(error);
    }
  }

  private answer(data: Record<string, unknown> | null): SignedInAnswer {
    if (!data || typeof data.customerId !== 'string' || typeof data.name !== 'string' || !isLanguage(data.language) || typeof data.idleSeconds !== 'number') throw unexpected();
    return {
      customerId: data.customerId,
      name: data.name,
      language: data.language,
      idleSeconds: data.idleSeconds,
      ...(typeof data.noticeSeconds === 'number' ? { noticeSeconds: data.noticeSeconds } : {}),
      ...(typeof data.returning === 'boolean' ? { returning: data.returning } : {}),
    };
  }

  private state(error: unknown): VerifyResult {
    if (!(error instanceof ApiError)) throw error;
    if (error.code === 'CODE_WRONG') {
      const tries = Number(error.fieldMessage('triesLeft'));
      return Number.isFinite(tries) ? { kind: 'wrong', triesLeft: tries } : { kind: 'wrong' };
    }
    if (error.code === 'CODE_EXPIRED') return { kind: 'expired' };
    if (error.code === 'CODE_LOCKED') return { kind: 'locked', retryAfterSeconds: this.lockSeconds(error) };
    if (error.code === 'CODE_RATE_LIMITED') return { kind: 'rate-limited', retryAfterSeconds: Number(error.fieldMessage('retryAfterSeconds')) || error.retryAfterSeconds || DEFAULT_LOCK_SECONDS };
    throw error;
  }

  private lockSeconds(error: ApiError): number {
    const until = Date.parse(error.fieldMessage('lockedUntil') ?? '');
    return Number.isFinite(until) ? Math.max(0, Math.ceil((until - this.now()) / 1000)) : (error.retryAfterSeconds ?? DEFAULT_LOCK_SECONDS);
  }
}
