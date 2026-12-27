/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/policies/summary-audience.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-007-BE-03
 * @story US-TEN03-007
 * @contract none
 * @slice 7  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN03-007-BE-03 | US-TEN03-007 | none | criteria none of its own (platform controls apply)
 * @class SummaryAudiencePolicy
 * @owasp A02 AC-SEC-TEN03-X-01
 * Control (A02): Later phase. A customer who has not agreed or has withdrawn consent gets no summary and the skipped send is logged [Reuse ConsentService.isGiven (LLD-EPIC-CUS-01)]
 * In plain words: Keeps one rule of the story (platform sends progress summaries by WhatsApp to customers who agreed (later phase) (phase 1)) in one small place, so that the services stay short. In short: select only customers whose consent record allows messages (ConsentService.isGiven(customerId, 'messages') of LLD-EPIC-CUS-01); a customer who has not agreed or has withdrawn is skipped ...
 * @dependencies ConsentService.isGiven (other epic or framework); SummaryMessageLogRepository.record (ST-TEN03-007-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SummaryAudiencePolicy {

  /**
   * @story US-TEN03-007  @contract none  @subtask ST-TEN03-007-BE-03
   * In plain words: select only customers whose consent record allows messages (ConsentService.isGiven(customerId, 'messages') of LLD-EPIC-CUS-01); a customer who has not agreed or has withdrawn is skipped ...
   * @dependencies ConsentService.isGiven (other epic or framework); SummaryMessageLogRepository.record (ST-TEN03-007-BE-02)
   */
  select(): void {
    // TODO: Select only customers whose consent record allows messages
    //       (ConsentService.isGiven(customerId, 'messages') of LLD-EPIC-CUS-01); a customer who has not
    //       agreed or has withdrawn is skipped and the skipped send is logged
    //       (SummaryMessageLogRepository.record, state skipped, no number)
  }
}
