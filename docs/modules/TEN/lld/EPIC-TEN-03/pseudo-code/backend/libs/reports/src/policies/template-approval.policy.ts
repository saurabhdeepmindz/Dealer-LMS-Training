/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/policies/template-approval.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-007-BE-04
 * @story US-TEN03-007
 * @contract none
 * @slice 7  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN03-007-BE-04 | US-TEN03-007 | none | criteria none of its own (platform controls apply)
 * @class TemplateApprovalPolicy
 * @owasp A01 AC-SEC-TEN03-X-02
 * Control (A01): Later phase. A message template that the tenant did not approve cannot be sent [New - epic-specific: the platform has no approved-template check]
 * In plain words: Keeps one rule of the story (platform sends progress summaries by WhatsApp to customers who agreed (later phase) (phase 1)) in one small place, so that the services stay short. In short: refuse a message template that the tenant did not approve (TemplateApprovalPort.isApproved); the check runs before any send
 * @dependencies TemplateApprovalPort.isApproved (ST-TEN03-007-BE-05); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TemplateApprovalPolicy {

  /**
   * @story US-TEN03-007  @contract none  @subtask ST-TEN03-007-BE-04
   * In plain words: refuse a message template that the tenant did not approve (TemplateApprovalPort.isApproved); the check runs before any send
   * @dependencies TemplateApprovalPort.isApproved (ST-TEN03-007-BE-05); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
   */
  assertApproved(): void {
    // TODO: Refuse a message template that the tenant did not approve
    //       (TemplateApprovalPort.isApproved); the check runs before any send
  }
}
