/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/one-time-code.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-004-BE-01
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind controller
 */

/**
 * Class RTM: ST-CUS01-004-BE-01 | US-CUS01-004 | API-AUTH-02 | criteria none of its own (platform controls apply)
 * @class OneTimeCodeController
 * In plain words: Thin door for API-AUTH-02. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); OneTimeCodeService.request (ST-CUS01-004-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OneTimeCodeController {

  /**
   * @story US-CUS01-004  @contract API-AUTH-02  @subtask ST-CUS01-004-BE-01
   * In plain words: public route; tenant from the registration handle (PublicTenantResolver).
   * @dependencies IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); OneTimeCodeService.request (ST-CUS01-004-BE-04)
   */
  request(): void {
    // TODO: 1 Public route; tenant from the registration handle (PublicTenantResolver).
    // TODO: 2 IdempotencyInterceptor: a double tap sends one text message only.
    // TODO: 3 CodeRequestDto: registrationId, Idempotency-Key 16 to 64 characters.
    // TODO: 4 OneTimeCodeService.request.
    // TODO: 5 Answer: resendAfterSeconds and the masked number.
  }
}
