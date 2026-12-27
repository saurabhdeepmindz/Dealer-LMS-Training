/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/register-webhook.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-010-BE-08
 * @story US-INT01-010
 * @contract none
 * @slice 10  @action StrictValidationPipe, ValidationFailedException  @kind dto
 */

/**
 * Class RTM: ST-INT01-010-BE-08 | US-INT01-010 | none | criteria none of its own (platform controls apply)
 * @class RegisterWebhookDto
 * In plain words: Names and checks the fields of a web address registration.
 * @dependencies TenantAddressPolicy (ST-INT01-010-BE-05); WebhookEventList (ST-INT01-010-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RegisterWebhookDto {

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-08
   * In plain words: address: required text of at most 2000 characters; must be an https address (TenantAddressPolicy checks the host).
   * @dependencies TenantAddressPolicy (ST-INT01-010-BE-05); WebhookEventList (ST-INT01-010-BE-04)
   */
  schema(): void {
    // TODO: 1 address: required text of at most 2000 characters; must be an https address
    //       (TenantAddressPolicy checks the host).
    // TODO: 2 events: a list of at least one name, each on WebhookEventList.
    // TODO: 3 Unknown fields are refused; no tenant id and no secret field is accepted.
  }
}
