/** What the transformer reads: the answer of the code request service (a stored record is never passed here). */
export interface CodeRequestResult {
  readonly resendAfterSeconds: number;
  readonly maskedMobile: string;
}

export interface CodeRequestResponse {
  readonly data: { readonly resendAfterSeconds: number; readonly maskedMobile: string };
}

/**
 * CodeRequestTransformer: toResponse. The answer of API-AUTH-02.
 * In plain words: returns the two fields of the contract, the wait before a new code may be asked (for example 30) and the
 * masked number (for example +91 98XXXX4821), and nothing else. The two fields are picked by name, so a code, a hash, a tenant, a
 * full number or a name that is present in the input can never come out; nothing stored is copied as it is.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-03
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-03
 * @contract API-AUTH-02
 * @owasp A02 AC-SEC-CUS-02-03
 * @dependencies ResponseMapper (ST-PLT01-011-BE-04)
 */
export class CodeRequestTransformer {
  toResponse(result: CodeRequestResult): CodeRequestResponse {
    if (!Number.isInteger(result?.resendAfterSeconds) || result.resendAfterSeconds < 0) throw new Error('CodeRequestTransformer: the wait is missing');
    if (typeof result.maskedMobile !== 'string' || !/^\+\d{1,3} \d{2}X+\d{4}$/.test(result.maskedMobile)) throw new Error('CodeRequestTransformer: the masked number is missing or not masked');
    return { data: { resendAfterSeconds: result.resendAfterSeconds, maskedMobile: result.maskedMobile } };
  }
}
