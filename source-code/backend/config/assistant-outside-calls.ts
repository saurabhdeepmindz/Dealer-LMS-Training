/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/config/assistant-outside-calls.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-015-BE-06
 * @story US-CUS04-015
 * @contract none
 * @slice 15  @action new  @kind config
 */

/**
 * Class RTM: ST-CUS04-015-BE-06 | US-CUS04-015 | none | criteria none of its own (platform controls apply)
 * @class AssistantOutsideCalls
 * @owasp A02 AC-SEC-CUS-04-X-02
 * @owasp A10 AC-SEC-CUS-10-09
 * Control (A02): Chat and speech keys are read from the key service only [Reuse KeyServicePort, EnvSchema (LLD-EPIC-PLT-01)]
 * Control (A10): The chat call times out, backs off and stops after a stated number of tries; no provider detail reaches the customer [Reuse OutsideCallClient, AddressAllowList, RetryPolicy, CircuitBreaker (LLD-EPIC-PLT-01)]
 * In plain words: Typed settings read from one place; the numbers are never written inside the code. Others use it: The adapters of EPIC-CUS-05 read their time limit, tries and key names from it; a new provider is added here and in OutsideAddresses.
 * @dependencies OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); RetryPolicy.nextDelay (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); CircuitBreaker.allow (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05); SpeechCallRunner (ST-CUS04-016-BE-01); OutsideAddresses (LLD-EPIC-PLT-01, ST-PLT01-016-BE-03); RetryPolicy (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); CircuitBreaker (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); EnvSchema.parse (LLD-EPIC-PLT-01, ST-PLT01-014-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantOutsideCalls {

  /**
   * @story US-CUS04-015  @contract none  @subtask ST-CUS04-015-BE-06
   * In plain words: give the target name, the time limit and the number of tries for the chat call: the adapter calls OutsideCallClient.call with a name from OutsideAddresses, so the call times out, backs ...
   * @dependencies OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); RetryPolicy.nextDelay (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); CircuitBreaker.allow (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05)
   */
  chatRule(): void {
    // TODO: Give the target name, the time limit and the number of tries for the chat call: the
    //       adapter calls OutsideCallClient.call with a name from OutsideAddresses, so the call times out,
    //       backs off (RetryPolicy, CircuitBreaker) and stops after the stated number; no provider or
    //       internal detail reaches the customer.
  }

  /**
   * @story US-CUS04-015  @contract none  @subtask ST-CUS04-015-BE-06
   * In plain words: gives the rule for the speech call
   * @dependencies SpeechCallRunner (ST-CUS04-016-BE-01); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); OutsideAddresses (LLD-EPIC-PLT-01, ST-PLT01-016-BE-03); RetryPolicy (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); CircuitBreaker (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05)
   */
  speechRule(): void {
    // TODO: 1 Give the target name, the time limit and the number of tries for the speech call;
    //       SpeechCallRunner calls OutsideCallClient.call with a name from OutsideAddresses, never an
    //       address typed in code.
    // TODO: 2 Timeout, back-off (RetryPolicy) and breaker (CircuitBreaker) as for the chat rule; no
    //       provider detail reaches the customer.
  }

  /**
   * @story US-CUS04-015  @contract none  @subtask ST-CUS04-015-BE-06
   * In plain words: name the keys of the chat and the speech service; the values are read only from the key service (KeyServicePort.getKey), never from the repository, logs or responses.
   * @dependencies KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); EnvSchema.parse (LLD-EPIC-PLT-01, ST-PLT01-014-BE-02)
   */
  keyNames(): void {
    // TODO: Name the keys of the chat and the speech service; the values are read only from the key
    //       service (KeyServicePort.getKey), never from the repository, logs or responses.
  }
}
