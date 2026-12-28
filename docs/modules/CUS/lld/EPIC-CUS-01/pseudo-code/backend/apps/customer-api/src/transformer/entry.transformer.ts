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
// Changed on 28 Dec 2026 (DEF-CUS-007): The entry answer (API-AUTH-09) says when the device is a kiosk. EntryResolver returns kiosk: true when the dealer token carries a kiosk id (the rule of slice 1, step 5); EntryTransformer adds device: "kiosk"; the field is absent on any other device. The front end draws the dealer box on the welcome screen only for a kiosk. The registration, consent and code screens keep their dealer line.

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
