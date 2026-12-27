/**
 * @file    file-address.port.ts
 * @module  Certificates
 * @story   US-CUS07-003
 * @subtask ST-CUS07-003-BE-04
 * @status  built
 * @since   2026-12-28
 *
 * The two doors of the file store the download reads through, owned by the quiz epic (LLD-EPIC-CUS-06, section 3.6; not built yet): the signed time-limited address of a
 * stored file, and the reading of the stored bytes (to check the checksum). `file-address.fakes.ts` holds the stand-ins.
 */

export interface FileAddressPort {
  /** A signed address of the stored file, valid for `seconds` and made for this customer only. */
  addressFor(fileRef: string, customerId: string, seconds: number): Promise<string>;
}

export interface FileBytesPort {
  /** The stored bytes of the file; throws when it cannot be read. */
  read(fileRef: string): Promise<Uint8Array>;
}
