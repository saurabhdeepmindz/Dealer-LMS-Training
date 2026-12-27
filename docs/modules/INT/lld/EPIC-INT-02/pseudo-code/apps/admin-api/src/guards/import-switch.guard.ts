/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/guards/import-switch.guard.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-03
 * @story US-INT02-008
 * @contract none
 * @slice 8  @action FailClosedRunner  @kind service
 */

/**
 * Class RTM: ST-INT02-008-BE-03 | US-INT02-008 | none | criteria none of its own (platform controls apply)
 * @class ImportSwitchGuard
 * In plain words: Does one job of the story: tenant Administrator sends a customer file and the import starts as a job (Later phase).
 * @dependencies ImportSwitch.assertOn (ST-INT02-012-BE-03); ImportOffException (ST-INT02-008-BE-14)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportSwitchGuard {

  /**
   * @story US-INT02-008  @contract none  @subtask ST-INT02-008-BE-03
   * In plain words: read the import switch of the tenant with ImportSwitch.assertOn.
   * @dependencies ImportSwitch.assertOn (ST-INT02-012-BE-03); ImportOffException (ST-INT02-008-BE-14)
   */
  canActivate(): void {
    // TODO: 1 Read the import switch of the tenant with ImportSwitch.assertOn.
    // TODO: 2 When off the call is refused with ImportOffException (409) before the file is read; any
    //       error in the lookup is a refusal.
  }
}
