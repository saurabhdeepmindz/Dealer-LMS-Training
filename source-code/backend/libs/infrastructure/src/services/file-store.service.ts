/**
 * @file    file-store.service.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/services/file-store.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-04
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * FileStore: put, get. Files: checked by content, kept safe, changes detected. In plain words: Store and read every upload through FileStore (the database holds the reference only).
 */

import { randomUUID } from 'node:crypto';
import { FileRefusedException } from '../errors/file-refused.exception.js';
import { FileStoragePort } from '../ports/file-storage.port.js';
import type { ChecksumGuard } from './checksum-guard.service.js';
import type { FileChecker, FileKind } from './file-checker.service.js';

/** The reference row of a stored file (the database holds this, never the bytes). */
export interface StoredFileRow {
  readonly id: string;
  readonly tenantId: string;
  readonly storageKey: string;
  readonly kind: FileKind;
  readonly size: number;
  readonly checksum: string;
  readonly createdAt: Date;
}

/** What the store needs from the table `stored_file` (the repository comes with the first epic that stores a file). */
export interface StoredFileIndex {
  save(row: StoredFileRow): Promise<void>;
  find(tenantId: string, id: string): Promise<StoredFileRow | null>;
}

/** What the store reports about a refusal; fits AuditWriter.recordRefusal. The name and the bytes are never part of it. */
export interface FileEvent {
  readonly what: 'file refused' | 'file changed';
  readonly tenantId: string;
  readonly actorId?: string;
  readonly reason: string;
}
export interface FileEventSink {
  record(event: FileEvent): Promise<unknown>;
}

export interface FileCaller {
  readonly tenantId: string;
  readonly userId?: string;
}

const WORD = /^[A-Za-z0-9_-]{1,64}$/;

/**
 * FileStore: put, get. Files: checked by content, kept safe, changes detected.
 * In plain words: Store and read every upload through FileStore (the database holds the reference only).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-04
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-04
 * @contract none
 * @ac       AC-US-PLT01-004-01
 * @ac       AC-US-PLT01-004-02
 * @owasp A08 AC-SEC-PLT-49
 * @dependencies none (framework only)
 */
export class FileStore {
  constructor(
    private readonly checker: FileChecker,
    private readonly checksums: ChecksumGuard,
    private readonly storage: FileStoragePort,
    private readonly index: StoredFileIndex,
    private readonly events?: FileEventSink,
    private readonly newId: () => string = () => randomUUID(),
    private readonly clock: () => Date = () => new Date(),
  ) {}

  /**
   * FileStore.put: checks the file, takes its checksum, stores it outside the web path and saves the reference row.
   * In plain words: nothing is stored unless FileChecker accepts the file; if the row cannot be saved the stored file is removed.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-04
   * @contract none
   * @ac       AC-US-PLT01-004-01
   * @dependencies FileChecker.check, ChecksumGuard.compute, FileStoragePort.put
   */
  async put(caller: FileCaller, file: { readonly name: unknown; readonly bytes: unknown }): Promise<{ id: string; kind: FileKind; size: number }> {
    if (typeof caller?.tenantId !== 'string' || !WORD.test(caller.tenantId)) throw new Error('FileStore: the caller has no usable tenant');
    let checked;
    try {
      checked = this.checker.check(file);
    } catch (e) {
      await this.report(e, caller, 'file refused');
      throw e;
    }
    const bytes = file.bytes as Uint8Array;
    const id = this.newId();
    const storageKey = `${caller.tenantId}/${id}`;
    const checksum = this.checksums.compute(bytes);
    await this.storage.put(storageKey, bytes);
    try {
      await this.index.save({ id, tenantId: caller.tenantId, storageKey, kind: checked.kind, size: checked.size, checksum, createdAt: this.clock() });
    } catch (e) {
      await this.storage.remove(storageKey);
      throw e;
    }
    return { id, kind: checked.kind, size: checked.size };
  }

  /**
   * FileStore.get: Stored file checksum checked on read
   * In plain words: finds the file for the caller's own tenant only (another tenant gets the answer for a missing file), reads it,
   * checks the checksum and refuses a changed file with FileRefusedException (409). The permission of the person is checked by the
   * download guard before this call.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-04
   * @contract none
   * @ac       AC-US-PLT01-004-02
   * @dependencies FileStoragePort.get, ChecksumGuard.verify
   */
  async get(caller: FileCaller, id: string): Promise<{ bytes: Uint8Array; kind: FileKind; size: number }> {
    const row = typeof id === 'string' && WORD.test(id) ? await this.index.find(caller.tenantId, id) : null;
    if (!row || row.tenantId !== caller.tenantId || !row.storageKey.startsWith(`${caller.tenantId}/`)) throw new FileRefusedException('missing');
    const bytes = await this.storage.get(row.storageKey);
    if (!bytes) throw new FileRefusedException('missing');
    try {
      this.checksums.verify(bytes, row.checksum);
    } catch (e) {
      await this.report(e, caller, 'file changed');
      throw e;
    }
    return { bytes, kind: row.kind, size: row.size };
  }

  private async report(error: unknown, caller: FileCaller, what: FileEvent['what']): Promise<void> {
    if (!this.events || !(error instanceof FileRefusedException)) return;
    try {
      await this.events.record({ what, tenantId: caller.tenantId, ...(caller.userId ? { actorId: caller.userId } : {}), reason: error.reason });
    } catch {
      // the log may be down; the refusal still stands
    }
  }
}
