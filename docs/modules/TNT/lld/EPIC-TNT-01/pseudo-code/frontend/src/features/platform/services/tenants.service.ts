/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/services/tenants.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-009-FE-08
 * @story US-TNT01-009
 * @contract none
 * @slice 9  @action new  @kind api
 * @hf HF-PLT-42-tenants.html  (states: main, no-tenants-yet, loading, suspend-dialog)
 */

/**
 * Class RTM: ST-TNT01-009-FE-08 | US-TNT01-009 | none | criteria none of its own (platform controls apply)
 * @class TenantsApi
 * In plain words: The calls of the tenant screens (phase 2).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantsApi {

  /**
   * @story US-TNT01-009  @contract none  @subtask ST-TNT01-009-FE-08
   * In plain words: calls API-PLT-01
   * @dependencies none
   */
  list(): void {
    // TODO: GET tenants with page, search, state filter and sort.
  }

  /**
   * @story US-TNT01-009  @contract none  @subtask ST-TNT01-009-FE-08
   * In plain words: calls API-PLT-02
   * @dependencies none
   */
  create(): void {
    // TODO: POST the tenant with an Idempotency-Key; the answer says whether the invitation e-mail was
    //       sent.
  }

  /**
   * @story US-TNT01-009  @contract none  @subtask ST-TNT01-009-FE-08
   * In plain words: calls API-PLT-03
   * @dependencies none
   */
  read(): void {
    // TODO: GET one tenant with its history.
  }

  /**
   * @story US-TNT01-009  @contract none  @subtask ST-TNT01-009-FE-08
   * In plain words: calls API-PLT-04
   * @dependencies none
   */
  suspend(): void {
    // TODO: POST suspend with the reason and an Idempotency-Key.
  }

  /**
   * @story US-TNT01-009  @contract none  @subtask ST-TNT01-009-FE-08
   * In plain words: calls API-PLT-05
   * @dependencies none
   */
  reactivate(): void {
    // TODO: POST reactivate with an Idempotency-Key.
  }

  /**
   * @story US-TNT01-009  @contract none  @subtask ST-TNT01-009-FE-08
   * In plain words: calls API-PLT-06
   * @dependencies none
   */
  offboard(): void {
    // TODO: POST offboard with the reason, the typed short code and an Idempotency-Key.
  }
}
