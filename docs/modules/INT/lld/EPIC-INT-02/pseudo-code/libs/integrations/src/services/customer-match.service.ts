/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-match.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-009-BE-05
 * @story US-INT02-009
 * @contract none
 * @slice 9  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-009-BE-05 | US-INT02-009 | none | criteria none of its own (platform controls apply)
 * @class CustomerMatchService
 * In plain words: Does one job of the story: import job adds or updates customers row by row and never touches progress (Later phase). In short: match by the tenant's Customer ID.
 * @dependencies CustomerDirectoryPort.findByCustomerId (ST-INT02-009-BE-07); CustomerDirectoryPort.findByPhone (ST-INT02-009-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerMatchService {

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-05
   * In plain words: match by the tenant's Customer ID.
   * @dependencies CustomerDirectoryPort.findByCustomerId (ST-INT02-009-BE-07); CustomerDirectoryPort.findByPhone (ST-INT02-009-BE-07)
   */
  matchRow(): void {
    // TODO: 1 Match by the tenant's Customer ID.
    // TODO: 2 When none, match by phone number and attach the Customer ID (customer registered by
    //       phone only).
    // TODO: 3 Refuse a row that would join two different customers.
  }
}
