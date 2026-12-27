/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/staff-session.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-003-BE-01
 * @story US-STF01-003
 * @contract API-STA-03, API-STA-04, API-STA-08
 * @slice 3  @action new  @kind controller
 */

/**
 * Class RTM: ST-STF01-003-BE-01 | US-STF01-003 | API-STA-03, API-STA-04, API-STA-08 | criteria AC-SEC-STF01-41-06
 * @class StaffSessionController
 * In plain words: Thin door for API-STA-03, API-STA-04, API-STA-08. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffSessionController {

  /**
   * @story US-STF01-003  @contract API-STA-03, API-STA-04, API-STA-08  @subtask ST-STF01-003-BE-01
   * In plain words: route: POST /api/admin/v1/auth/token/refresh (contract API-STA-03).
   * @dependencies none
   */
  refresh(): void {
    // TODO: Route: POST /api/admin/v1/auth/token/refresh (contract API-STA-03).
    // TODO: Refusals the contract names: 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }

  /**
   * @story US-STF01-003  @contract API-STA-03, API-STA-04, API-STA-08  @subtask ST-STF01-003-BE-01
   * In plain words: route: POST /api/admin/v1/auth/token/refresh (contract API-STA-03).
   * @dependencies none
   */
  signOut(): void {
    // TODO: Route: POST /api/admin/v1/auth/token/refresh (contract API-STA-03).
    // TODO: Refusals the contract names: 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }

  /**
   * @story US-STF01-003  @contract API-STA-03, API-STA-04, API-STA-08  @subtask ST-STF01-003-BE-01
   * In plain words: route: POST /api/admin/v1/auth/token/refresh (contract API-STA-03).
   * @dependencies none
   */
  me(): void {
    // TODO: Route: POST /api/admin/v1/auth/token/refresh (contract API-STA-03).
    // TODO: Refusals the contract names: 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
