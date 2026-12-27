/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/user-invitation.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-005-BE-01
 * @story US-STF01-005
 * @contract API-ACC-02, API-ACC-03
 * @slice 5  @action new  @kind controller
 */

/**
 * Class RTM: ST-STF01-005-BE-01 | US-STF01-005 | API-ACC-02, API-ACC-03 | criteria AC-SEC-STF01-39-05, AC-SEC-STF01-39-04
 * @class UserInvitationController
 * @owasp A04 AC-SEC-STF01-39-05
 * Control (A04): A double click on Invite makes one invitation [Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-ACC-02, API-ACC-03. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UserInvitationController {

  /**
   * @story US-STF01-005  @contract API-ACC-02, API-ACC-03  @subtask ST-STF01-005-BE-01
   * In plain words: route: POST /api/admin/v1/users/invitations (contract API-ACC-02).
   * @dependencies none
   */
  invite(): void {
    // TODO: Route: POST /api/admin/v1/users/invitations (contract API-ACC-02).
    // TODO: Refusals the contract names: 409 CONFLICT; 403 FORBIDDEN; 400 BAD_REQUEST; 422
    //       VALIDATION_FAILED; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }

  /**
   * @story US-STF01-005  @contract API-ACC-02, API-ACC-03  @subtask ST-STF01-005-BE-01
   * In plain words: route: POST /api/admin/v1/users/invitations (contract API-ACC-02).
   * @dependencies none
   */
  resend(): void {
    // TODO: Route: POST /api/admin/v1/users/invitations (contract API-ACC-02).
    // TODO: Refusals the contract names: 409 CONFLICT; 403 FORBIDDEN; 400 BAD_REQUEST; 422
    //       VALIDATION_FAILED; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
