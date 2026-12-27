/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/user-list.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-007-BE-01
 * @story US-STF01-007
 * @contract API-ACC-01, API-ACC-07
 * @slice 7  @action new  @kind controller
 */

/**
 * Class RTM: ST-STF01-007-BE-01 | US-STF01-007 | API-ACC-01, API-ACC-07 | criteria AC-SEC-STF01-39-01
 * @class UserListController
 * In plain words: Thin door for API-ACC-01, API-ACC-07. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UserListController {

  /**
   * @story US-STF01-007  @contract API-ACC-01, API-ACC-07  @subtask ST-STF01-007-BE-01
   * In plain words: route: GET /api/admin/v1/users (contract API-ACC-01).
   * @dependencies none
   */
  list(): void {
    // TODO: Route: GET /api/admin/v1/users (contract API-ACC-01).
    // TODO: Refusals the contract names: 403 FORBIDDEN; 401 UNAUTHORIZED; 422 VALIDATION_FAILED; 429
    //       RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }

  /**
   * @story US-STF01-007  @contract API-ACC-01, API-ACC-07  @subtask ST-STF01-007-BE-01
   * In plain words: route: GET /api/admin/v1/users (contract API-ACC-01).
   * @dependencies none
   */
  roles(): void {
    // TODO: Route: GET /api/admin/v1/users (contract API-ACC-01).
    // TODO: Refusals the contract names: 403 FORBIDDEN; 401 UNAUTHORIZED; 422 VALIDATION_FAILED; 429
    //       RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
