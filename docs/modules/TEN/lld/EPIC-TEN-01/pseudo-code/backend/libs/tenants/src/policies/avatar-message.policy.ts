/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/policies/avatar-message.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-004-BE-05
 * @story US-TEN01-004
 * @contract none
 * @slice 4  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN01-004-BE-05 | US-TEN01-004 | none | criteria AC-SEC-TEN01-34-04
 * @class AvatarMessagePolicy
 * @owasp A03 AC-SEC-TEN01-34-04
 * Control (A03): A message with markup or script is shown or spoken as plain text and is never sent to the language model [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform keeps the fourteen avatar messages and restores the standard wording (phase 1)) in one small place, so that the services stay short. In short: plain text, not empty, one or two short sentences; markup or script is stored as text and shown as text (OutputEncoder.render on the page); a rude word is never repeated; the message is ...
 * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AvatarMessagePolicy {

  /**
   * @story US-TEN01-004  @contract none  @subtask ST-TEN01-004-BE-05
   * In plain words: plain text, not empty, one or two short sentences; markup or script is stored as text and shown as text (OutputEncoder.render on the page); a rude word is never repeated; the message is ...
   * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
   */
  assertMessage(): void {
    // TODO: Plain text, not empty, one or two short sentences; markup or script is stored as text and
    //       shown as text (OutputEncoder.render on the page); a rude word is never repeated; the message is
    //       not an approved answer and is never sent to the language model
  }
}
