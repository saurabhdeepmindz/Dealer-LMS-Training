/** What the transformer reads: the answer of CodeVerificationService.verify (a stored record is never passed here). */
export interface CustomerSessionResult {
  readonly customerId: string;
  readonly name: string;
  readonly language: string;
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
  readonly returning: boolean;
}

export interface CustomerSessionResponse {
  readonly data: CustomerSessionResult;
}

/**
 * CustomerSessionTransformer: toResponse. The answer of API-AUTH-03.
 * In plain words: returns the six fields of the contract (customerId, name, language, idleSeconds, noticeSeconds, returning) and
 * nothing else. They are picked by name, so a number, a hash, a tenant, a session value, a token or a code that is present in the
 * input can never come out; the access and refresh values go out only as cookies, never in the body. The controller marks the answer
 * not cacheable.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract API-AUTH-03 | subtask ST-CUS01-005-BE-03
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-03
 * @contract API-AUTH-03
 * @owasp A02 AC-SEC-CUS-04-07
 * @dependencies ResponseMapper (ST-PLT01-011-BE-04)
 */
export class CustomerSessionTransformer {
  toResponse(result: CustomerSessionResult): CustomerSessionResponse {
    const text = (v: unknown): v is string => typeof v === 'string' && v !== '';
    if (!text(result?.customerId) || !text(result.name) || !text(result.language)) throw new Error('CustomerSessionTransformer: a field of the answer is missing');
    if (!Number.isInteger(result.idleSeconds) || !Number.isInteger(result.noticeSeconds)) throw new Error('CustomerSessionTransformer: the seconds are missing');
    return { data: { customerId: result.customerId, name: result.name, language: result.language, idleSeconds: result.idleSeconds, noticeSeconds: result.noticeSeconds, returning: result.returning === true } };
  }
}
