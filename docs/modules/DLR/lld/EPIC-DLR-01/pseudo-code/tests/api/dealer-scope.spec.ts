/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-scope.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-009-BE-05
 * @story US-DLR01-009
 * @contract none
 * @slice 9  @action new  @kind test
 */

/**
 * Class RTM: ST-DLR01-009-BE-05 | US-DLR01-009 | none | criteria none of its own (platform controls apply)
 * @class DealerScopeSpec
 * In plain words: Test that the dealer scope comes from the session and fails closed.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerScopeSpec {

  /**
   * @story US-DLR01-009  @contract none  @subtask ST-DLR01-009-BE-05
   * In plain words: send a different dealer id in the body, the query and a header.
   * @dependencies none
   */
  assertSessionOnly(): void {
    // TODO: 1 Send a different dealer id in the body, the query and a header.
    // TODO: 2 Expect the answer to be for the session's dealer or a refusal, never for the sent id.
  }

  /**
   * @story US-DLR01-009  @contract none  @subtask ST-DLR01-009-BE-05
   * In plain words: make the permission lookup throw.
   * @dependencies none
   */
  assertErrorRefuses(): void {
    // TODO: 1 Make the permission lookup throw.
    // TODO: 2 Expect a refusal (ScopeLookupFailedException handled as 403), not data.
  }

  /**
   * @story US-DLR01-009  @contract none  @subtask ST-DLR01-009-BE-05
   * In plain words: suspend the tenant; call a console route.
   * @dependencies none
   */
  assertSuspendedTenantRefused(): void {
    // TODO: 1 Suspend the tenant; call a console route.
    // TODO: 2 Expect the standard refusal and the session ended.
  }

  /**
   * @story US-DLR01-009  @contract none  @subtask ST-DLR01-009-BE-05
   * In plain words: move a staff member to another dealer, or deactivate them, between two requests.
   * @dependencies none
   */
  assertRoleChangeNextRequest(): void {
    // TODO: 1 Move a staff member to another dealer, or deactivate them, between two requests.
    // TODO: 2 Expect the second request to use the new rights.
  }
}
