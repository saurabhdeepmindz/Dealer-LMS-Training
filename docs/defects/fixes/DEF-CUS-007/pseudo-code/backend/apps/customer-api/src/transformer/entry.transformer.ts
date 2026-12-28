/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/entry.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-001-BE-03
 * @story US-CUS01-001
 * @contract API-AUTH-09
 * @slice 1  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS01-001-BE-03 | US-CUS01-001 | API-AUTH-09 | criteria none of its own (platform controls apply)
 * @class EntryTransformer
 * In plain words: Builds the answer of API-AUTH-09 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class EntryTransformer {

  /**
   * @story US-CUS01-001  @contract API-AUTH-09  @subtask ST-CUS01-001-BE-03
   * In plain words: return only what the contract answers: 200 {data:{state: ACTIVE | DEALER_INACTIVE, tenant:{programmeName, logo, assistantName, assistantLabel, languages}, dealer:{name}}} (suggested ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 200 {data:{state: ACTIVE | DEALER_INACTIVE,
    //       tenant:{programmeName, logo, assistantName, assistantLabel, languages}, dealer:{name}}}
    //       (suggested shape); kiosk is registered against the dealer when the call comes from a kiosk
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}

<mark class="fix">// @fix DEF-CUS-007
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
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
<mark class="fix">// @fix DEF-CUS-007
    /** 'kiosk' on a kiosk; absent on any other device. */
    readonly device?: 'kiosk';
</mark>
  };
}

const LOOK_FIELDS = ['programmeName', 'logo', 'assistantName', 'assistantLabel', 'languages'] as const;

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
<mark class="fix">// @fix DEF-CUS-007
        ...(result.kiosk ? { device: 'kiosk' as const } : {}),
</mark>
      },
    };
  }
}

</mark>
