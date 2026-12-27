/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-token.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-004-BE-01
 * @story US-TEN02-004
 * @contract API-NET-06
 * @slice 4  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN02-004-BE-01 | US-TEN02-004 | API-NET-06 | criteria AC-SEC-TEN02-35-08
 * @class DealerTokenService
 * @owasp A08 AC-SEC-TEN02-35-08
 * Control (A08): A dealer token changed by one character, or made for another dealer, is refused by the welcome screen and shows no dealer [Reuse HmacSigner.verify (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform gives each dealer its own QR code and web address (phase 1). In short: value is tenant id, dealer id and an expiry-free version marker, signed with the named key (HmacSigner.sign, key by KeyServicePort.getKey); only the signature, not the key, travels
 * @dependencies HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerTokenService {

  /**
   * @story US-TEN02-004  @contract API-NET-06  @subtask ST-TEN02-004-BE-01
   * In plain words: value is tenant id, dealer id and an expiry-free version marker, signed with the named key (HmacSigner.sign, key by KeyServicePort.getKey); only the signature, not the key, travels
   * @dependencies HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04)
   */
  issue(): void {
    // TODO: Value is tenant id, dealer id and an expiry-free version marker, signed with the named key
    //       (HmacSigner.sign, key by KeyServicePort.getKey); only the signature, not the key, travels
  }

  /**
   * @story US-TEN02-004  @contract API-NET-06  @subtask ST-TEN02-004-BE-01
   * In plain words: check the signature with HmacSigner.verify; a token changed by one character, or signed for another dealer or tenant, throws BadDealerTokenException; the answer for the customer shows no ...
   * @dependencies HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04)
   */
  verify(): void {
    // TODO: Check the signature with HmacSigner.verify; a token changed by one character, or signed
    //       for another dealer or tenant, throws BadDealerTokenException; the answer for the customer shows
    //       no dealer and no detail
  }
}
