/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/webhook-log-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-012-BE-02
 * @story US-INT01-012
 * @contract none
 * @slice 12  @action StrictValidationPipe, SortFilterWhitelist  @kind dto
 */

/**
 * Class RTM: ST-INT01-012-BE-02 | US-INT01-012 | none | criteria none of its own (platform controls apply)
 * @class WebhookLogQueryDto
 * In plain words: Checks the filters, sort and page of the message log.
 * @dependencies WebhookLogFields (ST-INT01-012-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookLogQueryDto {

  /**
   * @story US-INT01-012  @contract none  @subtask ST-INT01-012-BE-02
   * In plain words: state: sent, failed or retried; from and to: dates, to not before from; sort: names from WebhookLogFields only.
   * @dependencies WebhookLogFields (ST-INT01-012-BE-03)
   */
  schema(): void {
    // TODO: 1 state: sent, failed or retried; from and to: dates, to not before from; sort: names from
    //       WebhookLogFields only.
    // TODO: 2 page and pageSize: whole numbers, pageSize at most 100 (suggested).
  }
}
