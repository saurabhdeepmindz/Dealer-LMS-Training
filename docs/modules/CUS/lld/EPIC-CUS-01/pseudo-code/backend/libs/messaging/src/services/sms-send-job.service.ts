/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/services/sms-send-job.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-011-BE-01
 * @story US-CUS01-011
 * @contract none (outbox effect sms.send-code)
 * @slice 11  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS01-011-BE-01 | US-CUS01-011 | none (outbox effect sms.send-code) | criteria AC-SEC-CUS-01-X-01, AC-SEC-CUS-01-X-04, AC-SEC-CUS-02-06
 * @class SmsSendJob
 * @owasp A04 AC-SEC-CUS-01-X-04
 * @owasp A05 AC-SEC-CUS-01-X-01
 * @owasp A10 AC-SEC-CUS-02-06
 * Control (A04): If a step fails after the code record is written, the writes are undone or the job is retried so that no code exists that was never sent [Reuse OutboxDispatcher.dispatch (LLD-EPIC-PLT-01)]
 * Control (A05): Connector settings and keys are held in the secret service and never in the repository, logs or responses [Reuse KeyServicePort.getKey (LLD-EPIC-PLT-01)]
 * Control (A10): The provider call times out, is retried within the limit and shows no provider detail to the customer [Reuse OutsideCallClient.call (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: text message provider delivers the one-time code. In short: read the outbox entry; decrypt the code with FieldCipher.decrypt.
 * @dependencies FieldCipher.decrypt (ST-CUS01-003-BE-08); SmsTemplate.render (ST-CUS01-011-BE-04); TextMessagePort.send (ST-CUS01-011-BE-02); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); OutboxDispatcher.dispatch (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05); MaskedLogger.error (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); OneTimeCodeRepository.markUnsent (ST-CUS01-004-BE-09); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); OutboxEntryRepository.markFailed (LLD-EPIC-PLT-01, ST-PLT01-006-BE-04); RetryPolicy.canRetry (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SmsSendJob {

  /**
   * @story US-CUS01-011  @contract none (outbox effect sms.send-code)  @subtask ST-CUS01-011-BE-01
   * In plain words: read the outbox entry; decrypt the code with FieldCipher.decrypt.
   * @dependencies FieldCipher.decrypt (ST-CUS01-003-BE-08); SmsTemplate.render (ST-CUS01-011-BE-04); TextMessagePort.send (ST-CUS01-011-BE-02); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); OutboxDispatcher.dispatch (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05); MaskedLogger.error (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
   */
  handle(): void {
    // TODO: 1 Read the outbox entry; decrypt the code with FieldCipher.decrypt.
    // TODO: 2 SmsTemplate.render in the customer's language (wording suggested: programme name, the
    //       six digits, the life in minutes).
    // TODO: 3 TextMessagePort.send; the adapter reads the tenant's connector settings and keys from
    //       the secret service (KeyServicePort.getKey), never from the repository, log or response and calls
    //       the provider through OutsideCallClient.call (time limit, retry with growing waits, breaker).
    // TODO: 4 On success mark done and clear the stored code.
    // TODO: 5 On failure map to ProviderFailedException with no provider detail; the dispatcher
    //       retries up to three times.
    // TODO: 6 No code or provider text goes to a log (MaskedLogger).
  }

  /**
   * @story US-CUS01-011  @contract none (outbox effect sms.send-code)  @subtask ST-CUS01-011-BE-01
   * In plain words: after the third failure: OneTimeCodeRepository.markUnsent (so that no usable code exists that was never sent), SecurityEventEmitter.emit raises the alarm, the entry stays visible with ...
   * @dependencies OneTimeCodeRepository.markUnsent (ST-CUS01-004-BE-09); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); OutboxEntryRepository.markFailed (LLD-EPIC-PLT-01, ST-PLT01-006-BE-04); RetryPolicy.canRetry (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04)
   */
  onDeadLetter(): void {
    // TODO: Run the repository call in TenantContext with the tenant of the entry (DEF-PLT-002).
    // TODO: After the third failure: OneTimeCodeRepository.markUnsent (so that no usable code exists
    //       that was never sent), SecurityEventEmitter.emit raises the alarm, the entry stays visible with
    //       the attempts.
  }
}
