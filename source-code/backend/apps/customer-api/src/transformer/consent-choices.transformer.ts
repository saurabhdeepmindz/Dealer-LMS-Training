/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/consent-choices.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-05
 * @story US-CUS01-002
 * @contract API-AUTH-07
 * @slice 2  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';

/** What the transformer reads: the choices in force as the consent service returns them (the same shape as ConsentState of the identity library). */
export interface ConsentState {
  readonly learningRecord: boolean;
  readonly messages: boolean;
  readonly improveLessons: boolean;
}

export interface ConsentChoicesResponse {
  readonly data: { readonly consent: Record<string, unknown> };
}

const FIELDS = ['learningRecord', 'messages', 'improveLessons'] as const;

/**
 * ConsentChoicesTransformer: toResponse. The answer of API-AUTH-07.
 * In plain words: returns the choices now in force (the learning record is always on). Only these three flags leave, through
 * ResponseMapper: the consent record itself (ids, owner, times) is left out of every response unless the owner asks for it.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-07 | subtask ST-CUS01-002-BE-05
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-05
 * @contract API-AUTH-07
 * @ac       AC-US-CUS01-002-09
 * @owasp A02 AC-SEC-CUS-03-04
 * @dependencies ResponseMapper.map (ST-PLT01-011-BE-04)
 */
export class ConsentChoicesTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  toResponse(state: ConsentState): ConsentChoicesResponse {
    return { data: { consent: this.mapper.map({ ...state } as Record<string, unknown>, FIELDS) } };
  }
}
