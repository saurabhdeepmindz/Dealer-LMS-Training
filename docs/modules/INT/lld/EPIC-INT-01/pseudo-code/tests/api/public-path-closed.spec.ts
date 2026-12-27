/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/public-path-closed.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-001-BE-03
 * @story US-INT01-001
 * @contract none
 * @slice 1  @action RouteInventory, PublicRoutes  @kind test
 */

/**
 * Class RTM: ST-INT01-001-BE-03 | US-INT01-001 | none | criteria none of its own (platform controls apply)
 * @class PublicPathClosed
 * In plain words: Test that the public base path holds only the three agreed operations.
 * @dependencies RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublicPathClosed {

  /**
   * @story US-INT01-001  @contract none  @subtask ST-INT01-001-BE-03
   * In plain words: collect the routes of the public base path with RouteInventory.collect.
   * @dependencies RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16)
   */
  assertOnlyKnownOperations(): void {
    // TODO: 1 Collect the routes of the public base path with RouteInventory.collect.
    // TODO: 2 Expect exactly API-PUB-01, API-HLT-01 and API-HLT-02; any other route is a failure
    //       naming the route.
  }

  /**
   * @story US-INT01-001  @contract none  @subtask ST-INT01-001-BE-03
   * In plain words: list the operations of the public contract: only the certificate check (API-PUB-01) and the health probes (API-HLT-01, API-HLT-02).
   * @dependencies RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16)
   */
  assertNoKeyAccepted(): void {
    // TODO: 1 List the operations of the public contract: only the certificate check (API-PUB-01) and
    //       the health probes (API-HLT-01, API-HLT-02).
    // TODO: 2 Send a request with an API key header to every operation.
    // TODO: 3 Assert it is refused: no key is accepted in phase 1.
  }
}
