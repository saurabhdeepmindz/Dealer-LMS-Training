/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/messages/customer-import.message.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-12
 * @story US-INT02-008
 * @contract none
 * @slice 8  @action PlainDataReader  @kind service
 */

/**
 * Class RTM: ST-INT02-008-BE-12 | US-INT02-008 | none | criteria none of its own (platform controls apply)
 * @class CustomerImportMessage
 * In plain words: The message that starts the import job.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerImportMessage {
  // TODO: Named in the LLD: schema: tenant, import id, file ref, checksum
  // TODO: Declare tenantId, importId, fileRef and checksum; the schema is checked when the worker
  //       reads it.
  // TODO: No customer value is in the message.
}
