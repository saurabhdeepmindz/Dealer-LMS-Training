/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/staff-second-step.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-002-BE-01
 * @story US-STF01-002
 * @contract API-STA-02
 * @slice 2  @action new  @kind controller
 */

/**
 * Class RTM: ST-STF01-002-BE-01 | US-STF01-002 | API-STA-02 | criteria AC-SEC-STF01-41-02
 * @class StaffSecondStepController
 * In plain words: Thin door for API-STA-02. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffSecondStepController {

  /**
   * @story US-STF01-002  @contract API-STA-02  @subtask ST-STF01-002-BE-01
   * In plain words: route: POST /api/admin/v1/auth/second-step (contract API-STA-02).
   * @dependencies none
   */
  verify(): void {
    // TODO: Route: POST /api/admin/v1/auth/second-step (contract API-STA-02).
    // TODO: Refusals the contract names: 401 CODE_INVALID; 423 ACCOUNT_LOCKED; 400 BAD_REQUEST; 422
    //       VALIDATION_FAILED; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
