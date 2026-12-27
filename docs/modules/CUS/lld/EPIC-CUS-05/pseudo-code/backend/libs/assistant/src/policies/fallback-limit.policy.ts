/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/policies/fallback-limit.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-002-BE-01
 * @story US-CUS05-002
 * @contract none
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS05-002-BE-01 | US-CUS05-002 | none | criteria AC-SEC-CUS-05-X-10, AC-SEC-CUS-05-X-11
 * @class FallbackLimitPolicy
 * @owasp A04 AC-SEC-CUS-05-X-10
 * @owasp A04 AC-SEC-CUS-05-X-11
 * Control (A04): A tenant's fallback usage limit and a request rate beyond the stated rate - when a question is sent : the fallback is not called past the limit and the request is limited with the standard error. [Reuse RateLimiter (LLD-EPIC-PLT-01)]
 * Control (A04): An error inside the answer check or the settings lookup - when the question is handled : the fallback is not used and the tenant's refusal message is shown, never an unchecked answer. [Reuse FailClosedRunner (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform decides whether the fallback answer may be used and counts its use per tenant) in one small place, so that the services stay short. In short: run inside FailClosedRunner.run (control: any error in this check or in the settings lookup means not allowed, the failure is logged without personal data and nothing is counted).
 * @dependencies FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); AssistantSettingsProvider.read (ST-CUS05-001-BE-02); RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); ChatPolicyPort.mayUse (ST-CUS05-002-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); ChatPolicyPort.reportUse (ST-CUS05-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FallbackLimitPolicy {

  /**
   * @story US-CUS05-002  @contract none  @subtask ST-CUS05-002-BE-01
   * In plain words: run inside FailClosedRunner.run (control: any error in this check or in the settings lookup means not allowed, the failure is logged without personal data and nothing is counted).
   * @dependencies FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); AssistantSettingsProvider.read (ST-CUS05-001-BE-02); RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); ChatPolicyPort.mayUse (ST-CUS05-002-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  isAllowed(): void {
    // TODO: 1 Run inside FailClosedRunner.run (control: any error in this check or in the settings
    //       lookup means not allowed, the failure is logged without personal data and nothing is counted).
    // TODO: 2 AssistantSettingsProvider.read for the switch and the recorded acceptance; switch off or
    //       no acceptance means not allowed.
    // TODO: 3 RateLimiter.hit on the session's fallback rule (control: a rate beyond the stated rate
    //       means not allowed).
    // TODO: 4 ChatPolicyPort.mayUse(tenant, 'model_calls') answers from the live counter of
    //       EPIC-TNT-02; at the limit answer not allowed and write AuditWriter.record.
    // TODO: 5 Otherwise allowed.
  }

  /**
   * @story US-CUS05-002  @contract none  @subtask ST-CUS05-002-BE-01
   * In plain words: ChatPolicyPort.reportUse with the use id of the answer when the fallback answer is actually given; the same id twice counts once (UsageMeter of EPIC-TNT-02). This epic keeps no count of ...
   * @dependencies ChatPolicyPort.reportUse (ST-CUS05-002-BE-02)
   */
  recordUse(): void {
    // TODO: ChatPolicyPort.reportUse with the use id of the answer when the fallback answer is
    //       actually given; the same id twice counts once (UsageMeter of EPIC-TNT-02). This epic keeps no
    //       count of its own.
  }
}
