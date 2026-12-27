/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/user-change.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-008-BE-01
 * @story US-STF01-008
 * @contract API-ACC-04, API-ACC-05, API-ACC-06
 * @slice 8  @action new  @kind controller
 */

/**
 * Class RTM: ST-STF01-008-BE-01 | US-STF01-008 | API-ACC-04, API-ACC-05, API-ACC-06 | criteria AC-SEC-STF01-39-01
 * @class UserChangeController
 * In plain words: Thin door for API-ACC-04, API-ACC-05, API-ACC-06. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UserChangeController {

  /**
   * @story US-STF01-008  @contract API-ACC-04, API-ACC-05, API-ACC-06  @subtask ST-STF01-008-BE-01
   * In plain words: route: PATCH /api/admin/v1/users/{userId}/role (contract API-ACC-04).
   * @dependencies none
   */
  changeRole(): void {
    // TODO: Route: PATCH /api/admin/v1/users/{userId}/role (contract API-ACC-04).
    // TODO: Refusals the contract names: 404 NOT_FOUND; 409 LAST_ADMINISTRATOR; 400 BAD_REQUEST; 401
    //       UNAUTHORIZED; 422 VALIDATION_FAILED; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }

  /**
   * @story US-STF01-008  @contract API-ACC-04, API-ACC-05, API-ACC-06  @subtask ST-STF01-008-BE-01
   * In plain words: route: PATCH /api/admin/v1/users/{userId}/role (contract API-ACC-04).
   * @dependencies none
   */
  deactivate(): void {
    // TODO: Route: PATCH /api/admin/v1/users/{userId}/role (contract API-ACC-04).
    // TODO: Refusals the contract names: 404 NOT_FOUND; 409 LAST_ADMINISTRATOR; 400 BAD_REQUEST; 401
    //       UNAUTHORIZED; 422 VALIDATION_FAILED; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }

  /**
   * @story US-STF01-008  @contract API-ACC-04, API-ACC-05, API-ACC-06  @subtask ST-STF01-008-BE-01
   * In plain words: route: PATCH /api/admin/v1/users/{userId}/role (contract API-ACC-04).
   * @dependencies none
   */
  reactivate(): void {
    // TODO: Route: PATCH /api/admin/v1/users/{userId}/role (contract API-ACC-04).
    // TODO: Refusals the contract names: 404 NOT_FOUND; 409 LAST_ADMINISTRATOR; 400 BAD_REQUEST; 401
    //       UNAUTHORIZED; 422 VALIDATION_FAILED; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
