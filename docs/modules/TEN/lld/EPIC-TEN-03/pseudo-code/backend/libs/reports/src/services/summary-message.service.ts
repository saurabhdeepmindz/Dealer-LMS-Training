/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/summary-message.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-007-BE-07
 * @story US-TEN03-007
 * @contract none
 * @slice 7  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN03-007-BE-07 | US-TEN03-007 | none | criteria none of its own (platform controls apply)
 * @class SummaryMessageService
 * @owasp A10 AC-SEC-TEN03-X-03
 * Control (A10): Later phase. When the outside messaging service fails or is slow the call times out and retries stop after a stated number [Reuse OutsideCallClient.call (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform sends progress summaries by WhatsApp to customers who agreed (later phase) (phase 1). In short: read the tenant (TenantContext.requireTenant); take the approved template; select the audience; for each customer queue the message as a job (ConnectorSendPublisher.enqueue('whatsapp', ...
 * @dependencies SummaryAudiencePolicy.select (ST-TEN03-007-BE-03); TemplateApprovalPolicy.assertApproved (ST-TEN03-007-BE-04); ConnectorSendPublisher.enqueue (other epic or framework); SummaryMessageLogRepository.record (ST-TEN03-007-BE-02); ConnectorCallService.call (other epic or framework); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); RetryPolicy.canRetry (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SummaryMessageService {

  /**
   * @story US-TEN03-007  @contract none  @subtask ST-TEN03-007-BE-07
   * In plain words: read the tenant (TenantContext.requireTenant); take the approved template; select the audience; for each customer queue the message as a job (ConnectorSendPublisher.enqueue('whatsapp', ...
   * @dependencies SummaryAudiencePolicy.select (ST-TEN03-007-BE-03); TemplateApprovalPolicy.assertApproved (ST-TEN03-007-BE-04); ConnectorSendPublisher.enqueue (other epic or framework); SummaryMessageLogRepository.record (ST-TEN03-007-BE-02)
   */
  run(): void {
    // TODO: Read the tenant (TenantContext.requireTenant); take the approved template; select the
    //       audience; for each customer queue the message as a job
    //       (ConnectorSendPublisher.enqueue('whatsapp', payload) of LLD-EPIC-INT-02, written in the caller's
    //       transaction); record sent; count delivered and returned when receipts arrive (route TBD-Future)
  }

  /**
   * @story US-TEN03-007  @contract none  @subtask ST-TEN03-007-BE-07
   * In plain words: the call to the tenant's own provider goes through ConnectorCallService.call and the platform OutsideCallClient.call: time limit, retries that stop after a stated number, circuit ...
   * @dependencies ConnectorCallService.call (other epic or framework); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); RetryPolicy.canRetry (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04)
   */
  send(): void {
    // TODO: The call to the tenant's own provider goes through ConnectorCallService.call and the
    //       platform OutsideCallClient.call: time limit, retries that stop after a stated number, circuit
    //       breaker; a slow or failing service times out and the failure is neutral (WhatsApp is available
    //       false in the first release)
  }
}
