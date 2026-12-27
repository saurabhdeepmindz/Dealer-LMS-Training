/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/policies/webhook-retry.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-011-BE-06
 * @story US-INT01-011
 * @contract none
 * @slice 11  @action RetryPolicy  @kind policy
 */

/**
 * Class RTM: ST-INT01-011-BE-06 | US-INT01-011 | none | criteria none of its own (platform controls apply)
 * @class WebhookRetryPolicy
 * In plain words: Keeps the waits between tries of one message.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookRetryPolicy {

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-06
   * In plain words: return the wait before try n: 1 minute, 10 minutes, 1 hour, 6 hours, 17 hours (suggested; 5 tries over about 24 hours).
   * @dependencies none
   */
  delayFor(): void {
    // TODO: 1 Return the wait before try n: 1 minute, 10 minutes, 1 hour, 6 hours, 17 hours
    //       (suggested; 5 tries over about 24 hours).
    // TODO: 2 A try number above maxTries returns nothing: the caller marks the message failed.
  }

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-06
   * In plain words: return 5 (from the story, not settled, D-20).
   * @dependencies none
   */
  maxTries(): void {
    // TODO: Return 5 (from the story, not settled, D-20).
  }
}
