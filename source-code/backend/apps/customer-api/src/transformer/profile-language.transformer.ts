/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/profile-language.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-006-BE-03
 * @story US-CUS01-006
 * @contract API-AUTH-10
 * @slice 6  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';

/** What the transformer reads: the language the profile service saved. */
export interface SavedLanguage {
  readonly language: string;
}

export interface ProfileLanguageResponse {
  readonly data: { readonly language: unknown };
}

const FIELDS = ['language'] as const;

/**
 * ProfileLanguageTransformer: toResponse. The answer of API-AUTH-10.
 * In plain words: returns the language saved and nothing else, through ResponseMapper: no id, tenant, name, number or secret
 * leaves, and no stored row is copied as it is. A result without en or hi is a fault and is refused.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-006 | workflow W5 | frd FR-011.1 | contract API-AUTH-10 | subtask ST-CUS01-006-BE-03
 * @story    US-CUS01-006
 * @subtask  ST-CUS01-006-BE-03
 * @contract API-AUTH-10
 * @dependencies ResponseMapper.map (ST-PLT01-011-BE-04)
 */
export class ProfileLanguageTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  toResponse(saved: SavedLanguage): ProfileLanguageResponse {
    if (saved?.language !== 'en' && saved?.language !== 'hi') throw new Error('ProfileLanguageTransformer: the language of the answer is missing or invalid');
    return { data: this.mapper.map({ language: saved.language }, FIELDS) as { language: unknown } };
  }
}
