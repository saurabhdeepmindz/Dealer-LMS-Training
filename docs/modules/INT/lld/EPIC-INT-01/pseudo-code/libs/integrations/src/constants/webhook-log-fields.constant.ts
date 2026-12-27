/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/constants/webhook-log-fields.constant.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-012-BE-03
 * @story US-INT01-012
 * @contract none
 * @slice 12  @action SortFilterWhitelist  @kind service
 */

/**
 * Class RTM: ST-INT01-012-BE-03 | US-INT01-012 | none | criteria none of its own (platform controls apply)
 * @class WebhookLogFields
 * In plain words: The sort and filter names of the message log.
 * @dependencies SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookLogFields {
  // TODO: Sort names: createdAt, state, tries; filter names: state, from, to, subscriptionId
  //       (suggested list).
  // TODO: Used by SortFilterWhitelist.
}
