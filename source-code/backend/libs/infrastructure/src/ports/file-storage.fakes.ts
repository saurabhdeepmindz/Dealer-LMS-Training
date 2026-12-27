/**
 * @file    file-storage.fakes.ts
 * @module  Infrastructure
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-02
 * @status  built
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * InMemoryFileStorage: the in-memory file store used by tests and local runs. In plain words: keeps copies of the bytes in a map,
 * checks every key, and never replaces a stored file.
 */
import { FileStoragePort } from './file-storage.port.js';

export class InMemoryFileStorage extends FileStoragePort {
  private readonly files = new Map<string, Uint8Array>();

  override async put(key: string, bytes: Uint8Array): Promise<void> {
    FileStoragePort.assertKey(key);
    if (!(bytes instanceof Uint8Array)) throw new Error('InMemoryFileStorage: the bytes are not a byte array');
    if (this.files.has(key)) throw new Error('InMemoryFileStorage: a file is already stored under this key');
    this.files.set(key, Uint8Array.from(bytes));
  }

  override async get(key: string): Promise<Uint8Array | null> {
    FileStoragePort.assertKey(key);
    const found = this.files.get(key);
    return found ? Uint8Array.from(found) : null;
  }

  override async remove(key: string): Promise<void> {
    FileStoragePort.assertKey(key);
    this.files.delete(key);
  }

  /** For tests only: replaces the stored bytes the way a change outside the platform would. */
  tamper(key: string, bytes: Uint8Array): void {
    this.files.set(key, Uint8Array.from(bytes));
  }
}
