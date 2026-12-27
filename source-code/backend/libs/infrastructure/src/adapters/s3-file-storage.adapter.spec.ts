/**
 * @file    s3-file-storage.adapter.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-03
 * @tc      TC-PLT01-004-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the object-store version of the file store keeps every file private and encrypted, never as a page the web can
 * show, never over an existing file, and only under a checked key; a client failure is never taken for a stored file.
 */
import { describe, expect, it } from 'vitest';
import { FileStoragePort } from '../ports/file-storage.port.js';
import { S3FileStorageAdapter } from './s3-file-storage.adapter.js';
import type { S3Like } from './s3-file-storage.adapter.js';

function fakeClient() {
  const calls: { op: string; input: Record<string, unknown> }[] = [];
  const objects = new Map<string, Uint8Array>();
  const client: S3Like = {
    async putObject(input) {
      calls.push({ op: 'put', input: { ...input } });
      if (input.IfNoneMatch === '*' && objects.has(input.Key)) throw Object.assign(new Error('PreconditionFailed'), { name: 'PreconditionFailed' });
      objects.set(input.Key, Uint8Array.from(input.Body));
    },
    async getObject(input) {
      calls.push({ op: 'get', input: { ...input } });
      const found = objects.get(input.Key);
      if (!found) throw Object.assign(new Error('missing'), { name: 'NoSuchKey' });
      return { Body: Uint8Array.from(found) };
    },
    async deleteObject(input) {
      calls.push({ op: 'delete', input: { ...input } });
      objects.delete(input.Key);
    },
  };
  return { client, calls, objects };
}
const bytes = (...n: number[]) => Uint8Array.from(n);

describe('S3FileStorageAdapter', () => {
  it('is a FileStoragePort', () => {
    expect(new S3FileStorageAdapter(fakeClient().client, 'files-bucket')).toBeInstanceOf(FileStoragePort);
  });

  it('puts the file private, encrypted with the key service, as a download only, and never over a stored file', async () => {
    const { client, calls } = fakeClient();
    await new S3FileStorageAdapter(client, 'files-bucket').put('t1/f1', bytes(1, 2));
    expect(calls[0]?.input).toMatchObject({
      Bucket: 'files-bucket',
      Key: 't1/f1',
      ContentType: 'application/octet-stream',
      ContentDisposition: 'attachment',
      ServerSideEncryption: 'aws:kms',
      CacheControl: 'private, no-store',
      IfNoneMatch: '*',
    });
    expect(calls[0]?.input).not.toHaveProperty('ACL');
  });

  it('refuses to put over a stored file', async () => {
    const { client } = fakeClient();
    const s3 = new S3FileStorageAdapter(client, 'files-bucket');
    await s3.put('t1/f1', bytes(1));
    await expect(s3.put('t1/f1', bytes(2))).rejects.toThrow('already');
  });

  it('gives the bytes back, and null when there is no such file', async () => {
    const { client } = fakeClient();
    const s3 = new S3FileStorageAdapter(client, 'files-bucket');
    await s3.put('t1/f1', bytes(7, 8));
    expect(await s3.get('t1/f1')).toEqual(bytes(7, 8));
    expect(await s3.get('t1/none')).toBeNull();
  });

  it('a failure of the client is an error, never a missing file or a stored one', async () => {
    const broken: S3Like = {
      putObject: async () => { throw new Error('network down'); },
      getObject: async () => { throw Object.assign(new Error('denied'), { name: 'AccessDenied' }); },
      deleteObject: async () => { throw new Error('network down'); },
    };
    const s3 = new S3FileStorageAdapter(broken, 'files-bucket');
    await expect(s3.put('t1/f1', bytes(1))).rejects.toThrow('could not');
    await expect(s3.get('t1/f1')).rejects.toThrow('could not');
    await expect(s3.remove('t1/f1')).rejects.toThrow('could not');
  });

  it('removes a file, and does not fail when there is none', async () => {
    const { client, objects } = fakeClient();
    const s3 = new S3FileStorageAdapter(client, 'files-bucket');
    await s3.put('t1/f1', bytes(1));
    await s3.remove('t1/f1');
    expect(objects.size).toBe(0);
    await expect(s3.remove('t1/f1')).resolves.toBeUndefined();
  });

  it('checks the key before any call, and the prefix is part of the key', async () => {
    const { client, calls } = fakeClient();
    const s3 = new S3FileStorageAdapter(client, 'files-bucket', 'uploads');
    await expect(s3.put('../x', bytes(1))).rejects.toThrow();
    await expect(s3.get('t1/f1.png')).rejects.toThrow();
    expect(calls).toHaveLength(0);
    await s3.put('t1/f1', bytes(1));
    expect(calls[0]?.input.Key).toBe('uploads/t1/f1');
  });

  it('refuses a bucket name or prefix that is not plain, and bytes that are not a byte array', async () => {
    const { client } = fakeClient();
    for (const bad of ['', 'UPPER', 'a/b', '../x', 'a b', 'ab']) expect(() => new S3FileStorageAdapter(client, bad)).toThrow();
    expect(() => new S3FileStorageAdapter(client, 'files-bucket', '../up')).toThrow();
    await expect(new S3FileStorageAdapter(client, 'files-bucket').put('t1/f1', 'x' as never)).rejects.toThrow();
  });

  it('does not put the bucket name, the key or the bytes in an error text', async () => {
    const broken: S3Like = { putObject: async () => { throw new Error('boom files-bucket t1/f1'); }, getObject: async () => ({ Body: bytes() }), deleteObject: async () => undefined };
    const err = await new S3FileStorageAdapter(broken, 'files-bucket').put('t1/f1', bytes(1)).catch((e: Error) => e);
    expect((err as Error).message).not.toMatch(/files-bucket|t1\/f1/);
  });
});
