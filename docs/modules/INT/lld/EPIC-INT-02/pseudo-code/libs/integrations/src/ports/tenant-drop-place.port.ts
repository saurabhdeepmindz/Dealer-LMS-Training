/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/tenant-drop-place.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-010-BE-01
 * @story US-INT02-010
 * @contract none
 * @slice 10  @action -  @kind port
 */

/**
 * Class RTM: ST-INT02-010-BE-01 | US-INT02-010 | none | criteria none of its own (platform controls apply)
 * @class TenantDropPlacePort
 * @owasp A07 AC-SEC-INT02-X-28
 * Control (A07): A sender of the daily file proves who it is and writes only to its own tenant's place [New (TBD-Future: file transfer not decided, epic point P-4); stand-in InMemoryDropPlace]
 * In plain words: A named door to the place where a tenant's sender leaves a customer file. The file transfer provider gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantDropPlacePort {

  /**
   * @story US-INT02-010  @contract none  @subtask ST-INT02-010-BE-01
   * In plain words: input: the key or credential offered. Answer: the tenant it belongs to, or nothing.
   * @dependencies none
   */
  // TODO: 1 Input: the key or credential offered. Answer: the tenant it belongs to, or nothing.
  // TODO: 2 A sender can write only to its own tenant's place.
  authenticateSender(): unknown;

  /**
   * @story US-INT02-010  @contract none  @subtask ST-INT02-010-BE-01
   * In plain words: input: tenantId. Answer: the files that arrived and were not yet picked up, with name, size and arrival time.
   * @dependencies none
   */
  // TODO: Input: tenantId. Answer: the files that arrived and were not yet picked up, with name, size
  //       and arrival time.
  listArrived(): unknown;

  /**
   * @story US-INT02-010  @contract none  @subtask ST-INT02-010-BE-01
   * In plain words: input: tenantId and file name. Answer: the bytes of the file; refuses a name outside the tenant's place.
   * @dependencies none
   */
  // TODO: Input: tenantId and file name. Answer: the bytes of the file; refuses a name outside the
  //       tenant's place.
  readFile(): unknown;

  /**
   * @story US-INT02-010  @contract none  @subtask ST-INT02-010-BE-01
   * In plain words: input: tenantId and file name. Marks the file picked up so that a second run does not read it again.
   * @dependencies none
   */
  // TODO: Input: tenantId and file name. Marks the file picked up so that a second run does not read
  //       it again.
  markPicked(): unknown;
}
