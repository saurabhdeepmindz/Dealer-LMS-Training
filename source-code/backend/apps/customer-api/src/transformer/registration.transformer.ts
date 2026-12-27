/** What the transformer reads: the answer of RegistrationService.register (a stored record is never passed here). */
export interface RegistrationResult {
  readonly registrationId: string;
  readonly alreadyRegistered: boolean;
}

export interface RegistrationResponse {
  readonly data: { readonly registrationId: string; readonly alreadyRegistered: boolean };
}

/**
 * RegistrationTransformer: toResponse. The answer of API-AUTH-01.
 * In plain words: returns the two fields of the contract and nothing else: the signed registrationId and the flag
 * alreadyRegistered. Nothing is a customer until the code is checked (API-AUTH-03). The two fields are picked by name from the
 * result, so a name, a number, a hash, a tenant or a dealer that is present in the input can never come out; nothing stored is
 * copied as it is. (The registration handle is the answer itself, so it is not passed through ResponseMapper, which hides it by name.)
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-03
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-03
 * @contract API-AUTH-01
 * @owasp A02 AC-SEC-CUS-02-03
 * @dependencies ResponseMapper (ST-PLT01-011-BE-04)
 */
export class RegistrationTransformer {
  toResponse(result: RegistrationResult): RegistrationResponse {
    if (typeof result?.registrationId !== 'string' || result.registrationId === '') throw new Error('RegistrationTransformer: the registration id is missing');
    return { data: { registrationId: result.registrationId, alreadyRegistered: result.alreadyRegistered === true } };
  }
}
