/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/control-panel/src/commands/load-content.command.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-006-BE-08
 * @story US-CNT01-006
 * @contract none (internal)
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-006-BE-08 | US-CNT01-006 | none (internal) | criteria none of its own (platform controls apply)
 * @class LoadContentCommand
 * In plain words: Does one job of the story: platform loads the starting content of a tenant from the template (phase 1). In short: call StartupCheck.run (PLT-01).
 * @dependencies StartupCheck.run (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ContentImportLoader.load (ST-CNT01-006-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LoadContentCommand {

  /**
   * @story US-CNT01-006  @contract none (internal)  @subtask ST-CNT01-006-BE-08
   * In plain words: call StartupCheck.run (PLT-01).
   * @dependencies StartupCheck.run (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ContentImportLoader.load (ST-CNT01-006-BE-01)
   */
  run(): void {
    // TODO: 1 Call StartupCheck.run (PLT-01).
    // TODO: 2 Read the tenant argument and run inside TenantContext.run(tenant) (the tenant is set by
    //       the command, never typed in a body).
    // TODO: 3 Call ContentImportLoader.load and print the report.
  }
}
