/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/entry.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-03
 * @story US-CUS01-001
 * @contract API-AUTH-09
 * @slice 1  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import type { EntryResult } from '@libs/identity';

export interface EntryResponse {
  readonly data: {
    readonly state: 'ACTIVE' | 'DEALER_INACTIVE';
    readonly language: string;
    readonly tenant: Record<string, unknown>;
    readonly dealer: Record<string, unknown>;
    /** 'kiosk' on a kiosk; absent on any other device. */
    readonly device?: 'kiosk';
  };
}

const LOOK_FIELDS = ['programmeName', 'logo', 'assistantName', 'assistantLabel', 'languages', 'ownerName'] as const;

/**
 * EntryTransformer: toResponse. The answer of API-AUTH-09.
 * In plain words: returns only what the contract answers (state, language, the look of the tenant and the dealer name). Every field
 * goes through ResponseMapper, so a secret or personal field in the input never comes out; nothing stored is copied as it is, and
 * the tenant id stays inside.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract API-AUTH-09 | subtask ST-CUS01-001-BE-03
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-03
 * @contract API-AUTH-09
 * @dependencies ResponseMapper.map (ST-PLT01-011-BE-04)
 */
export class EntryTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  toResponse(result: EntryResult): EntryResponse {
    return {
      data: {
        state: result.state,
        language: result.language,
        tenant: this.mapper.map({ ...result.look } as Record<string, unknown>, LOOK_FIELDS),
        dealer: this.mapper.map({ name: result.dealerName }, ['name']),
        ...(result.kiosk ? { device: 'kiosk' as const } : {}),
      },
    };
  }
}
