/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/coupon-code-signer.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-004-BE-02
 * @story US-RWD01-004
 * @contract TBD-RWD01-08 (TBD-Future)
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-RWD01-004-BE-02 | US-RWD01-004 | TBD-RWD01-08 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponCodeSigner
 * @owasp A08 AC-SEC-RWD01-X-05
 * Control (A08): It cannot be guessed or forged: a code with a changed character, a changed value or another tenant's signature fails the signature check [Reuse HmacSigner, SecureRandom, KeyServicePort (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform issues one signed coupon per earned tier. In short: random part: SecureRandom.token (never a running number, never from a clock).
 * @dependencies SecureRandom.token (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponCodeSigner {

  /**
   * @story US-RWD01-004  @contract TBD-RWD01-08 (TBD-Future)  @subtask ST-RWD01-004-BE-02
   * In plain words: random part: SecureRandom.token (never a running number, never from a clock).
   * @dependencies SecureRandom.token (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04)
   */
  create(): void {
    // TODO: 1 Random part: SecureRandom.token (never a running number, never from a clock).
    // TODO: 2 Signing input: tenant id, definition id, expiry and the random part.
    // TODO: 3 HmacSigner.sign with the key named coupon-signing from KeyServicePort.getKey.
    // TODO: 4 The code is the random part, a dash and the shortened signature, in a letter set without
    //       look-alike characters so that it can be typed.
  }

  /**
   * @story US-RWD01-004  @contract TBD-RWD01-08 (TBD-Future)  @subtask ST-RWD01-004-BE-02
   * In plain words: HmacSigner.verify on the same input: a changed character, a changed value or another tenant's signature fails. Runs inside FailClosedRunner.run in the check (slice 6).
   * @dependencies HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
   */
  verify(): void {
    // TODO: HmacSigner.verify on the same input: a changed character, a changed value or another
    //       tenant's signature fails. Runs inside FailClosedRunner.run in the check (slice 6).
  }
}
