/**
 * @file    file-storage.port.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/ports/file-storage.port.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-02
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * FileStoragePort: put, get, remove. Files: checked by content, kept safe, changes detected. In plain words: Never imported by a domain lib except through FileStore.
 */

/**
 * FileStoragePort: put, get, remove. Files: checked by content, kept safe, changes detected.
 * In plain words: Never imported by a domain lib except through FileStore.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-02
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-02
 * @contract none
 * @ac       AC-US-PLT01-004-01
 * @dependencies none (framework only)
 */
export class FileStoragePort {
  private static readonly KEY = /^[A-Za-z0-9_-]{1,64}\/[A-Za-z0-9_-]{1,64}$/;

  /** A storage key is `<tenant>/<id>` of letters, digits, dash and underscore: no path parts, no dots, no extension. */
  static assertKey(key: unknown): asserts key is string {
    if (typeof key !== 'string' || !FileStoragePort.KEY.test(key)) throw new Error('FileStoragePort: the storage key is not allowed');
  }

  /**
   * FileStoragePort.put: stores the bytes under a key outside the web path. A stored file is never replaced.
   * In plain words: the file goes to the object store, not to a folder the web server shows.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-02
   * @contract none
   * @ac       AC-US-PLT01-004-01
   */
  put(_key: string, _bytes: Uint8Array): Promise<void> {
    return FileStoragePort.unbound();
  }

  /**
   * FileStoragePort.get: the bytes under a key, or null when there is none.
   * In plain words: reads a stored file; the caller checks the permission and the checksum.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-02
   * @contract none
   * @ac       AC-US-PLT01-004-01
   */
  get(_key: string): Promise<Uint8Array | null> {
    return FileStoragePort.unbound();
  }

  /**
   * FileStoragePort.remove: deletes the file under a key (nothing happens when there is none).
   * In plain words: removes a stored file.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-02
   * @contract none
   * @ac       AC-US-PLT01-004-01
   */
  remove(_key: string): Promise<void> {
    return FileStoragePort.unbound();
  }

  /** A call on the bare port fails, so a missing binding can never look like "a file was stored". */
  private static unbound(): Promise<never> {
    return Promise.reject(new Error('FileStoragePort is not bound to an adapter'));
  }
}
