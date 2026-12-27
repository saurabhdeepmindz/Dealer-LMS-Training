/**
 * @file    s3-file-storage.adapter.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/adapters/s3-file-storage.adapter.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-03
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * S3FileStorageAdapter: put, get, remove. Files: checked by content, kept safe, changes detected. In plain words: Helps the platform keep this promise: Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused ...
 */

import { FileStoragePort } from '../ports/file-storage.port.js';

/**
 * The few object-store calls the adapter needs (AWS S3 style). The client package is not a dependency of the project yet; the app
 * wiring passes a real client that has these three methods.
 */
export interface S3Like {
  putObject(input: {
    Bucket: string;
    Key: string;
    Body: Uint8Array;
    ContentType: string;
    ContentDisposition: string;
    CacheControl: string;
    ServerSideEncryption: 'aws:kms';
    IfNoneMatch: '*';
  }): Promise<unknown>;
  getObject(input: { Bucket: string; Key: string }): Promise<{ Body: Uint8Array }>;
  deleteObject(input: { Bucket: string; Key: string }): Promise<unknown>;
}

const BUCKET = /^[a-z0-9][a-z0-9.-]{2,62}$/;
const PREFIX = /^[A-Za-z0-9_-]{1,40}$/;

/**
 * S3FileStorageAdapter: put, get, remove. Files: checked by content, kept safe, changes detected.
 * In plain words: Helps the platform keep this promise: Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused ...
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-03
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-03
 * @contract none
 * @ac       AC-US-PLT01-004-01
 * @dependencies none (framework only)
 */
export class S3FileStorageAdapter extends FileStoragePort {
  constructor(
    private readonly client: S3Like,
    private readonly bucket: string,
    private readonly prefix?: string,
  ) {
    super();
    if (!BUCKET.test(bucket) || bucket.includes('..')) throw new Error('S3FileStorageAdapter: the bucket name is not allowed');
    if (prefix !== undefined && !PREFIX.test(prefix)) throw new Error('S3FileStorageAdapter: the prefix is not allowed');
  }

  /**
   * S3FileStorageAdapter.put: stores the bytes private, encrypted, as a download only, and never over a stored file.
   * In plain words: the file goes to the object store (outside the web path) with no public access.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-03
   * @contract none
   * @ac       AC-US-PLT01-004-01
   */
  override async put(key: string, bytes: Uint8Array): Promise<void> {
    FileStoragePort.assertKey(key);
    if (!(bytes instanceof Uint8Array)) throw new Error('S3FileStorageAdapter: the bytes are not a byte array');
    try {
      await this.client.putObject({
        Bucket: this.bucket,
        Key: this.full(key),
        Body: bytes,
        ContentType: 'application/octet-stream',
        ContentDisposition: 'attachment',
        CacheControl: 'private, no-store',
        ServerSideEncryption: 'aws:kms',
        IfNoneMatch: '*',
      });
    } catch (e) {
      if ((e as { name?: string }).name === 'PreconditionFailed') throw new Error('S3FileStorageAdapter: a file is already stored under this key');
      throw new Error('S3FileStorageAdapter: could not store the file');
    }
  }

  /**
   * S3FileStorageAdapter.get: the bytes, or null when the store says there is no such file; any other failure is an error.
   * In plain words: reads a stored file.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-03
   * @contract none
   * @ac       AC-US-PLT01-004-01
   */
  override async get(key: string): Promise<Uint8Array | null> {
    FileStoragePort.assertKey(key);
    try {
      const out = await this.client.getObject({ Bucket: this.bucket, Key: this.full(key) });
      return Uint8Array.from(out.Body);
    } catch (e) {
      if ((e as { name?: string }).name === 'NoSuchKey') return null;
      throw new Error('S3FileStorageAdapter: could not read the file');
    }
  }

  /**
   * S3FileStorageAdapter.remove: deletes the file; nothing happens when there is none.
   * In plain words: removes a stored file.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-03
   * @contract none
   * @ac       AC-US-PLT01-004-01
   */
  override async remove(key: string): Promise<void> {
    FileStoragePort.assertKey(key);
    try {
      await this.client.deleteObject({ Bucket: this.bucket, Key: this.full(key) });
    } catch {
      throw new Error('S3FileStorageAdapter: could not remove the file');
    }
  }

  private full(key: string): string {
    return this.prefix ? `${this.prefix}/${key}` : key;
  }
}
