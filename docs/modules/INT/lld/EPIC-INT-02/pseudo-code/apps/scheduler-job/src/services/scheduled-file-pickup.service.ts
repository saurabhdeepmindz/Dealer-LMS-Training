/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/scheduler-job/src/services/scheduled-file-pickup.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-010-BE-03
 * @story US-INT02-010
 * @contract none
 * @slice 10  @action FailClosedRunner, SecurityEventEmitter  @kind service
 */

/**
 * Class RTM: ST-INT02-010-BE-03 | US-INT02-010 | none | criteria none of its own (platform controls apply)
 * @class ScheduledFilePickup
 * In plain words: Does one job of the story: daily customer file arrives by schedule and is handled like an upload (Later phase). In short: for each tenant with the switch on: TenantDropPlacePort.listArrived (only the tenant's own place).
 * @dependencies TenantDropPlacePort.authenticateSender (ST-INT02-010-BE-01); TenantDropPlacePort.listArrived (ST-INT02-010-BE-01); CustomerFileCheck.check (ST-INT02-008-BE-05); CustomerImportService.start (ST-INT02-008-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScheduledFilePickup {

  /**
   * @story US-INT02-010  @contract none  @subtask ST-INT02-010-BE-03
   * In plain words: for each tenant with the switch on: TenantDropPlacePort.listArrived (only the tenant's own place).
   * @dependencies TenantDropPlacePort.authenticateSender (ST-INT02-010-BE-01); TenantDropPlacePort.listArrived (ST-INT02-010-BE-01); CustomerFileCheck.check (ST-INT02-008-BE-05); CustomerImportService.start (ST-INT02-008-BE-08)
   */
  run(): void {
    // TODO: 1 For each tenant with the switch on: TenantDropPlacePort.listArrived (only the tenant's
    //       own place).
    // TODO: 2 authenticateSender: the sender proves who it is with a key or credential of the tenant;
    //       a place accepts writes from its own tenant's sender only.
    // TODO: 3 CustomerFileCheck.check, then CustomerImportService.start with the sender 'scheduled'
    //       (same checks and job as an upload).
    // TODO: 4 markPicked.
    // TODO: 5 Any failure of the check refuses the file (FailClosedRunner).
  }
}
