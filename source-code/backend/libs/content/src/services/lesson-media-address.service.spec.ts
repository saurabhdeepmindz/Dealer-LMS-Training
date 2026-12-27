/**
 * @file    lesson-media-address.service.spec.ts
 * @module  Content
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-07
 * @tc      TC-CUS03-003-S03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonMediaAddressResolver gives each picture or clip of a lesson a signed address with a short life, after the real file store has read the file and the real checksum guard has compared it with the checksum published with the lesson; a file whose checksum changed is refused and gets no address, a file that is not available gets no address, and an address used after its time limit is not served (TC-CUS03-003-S03).
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ChecksumGuard, FileChecker, FileStore, InMemoryFileStorage } from '@libs/infrastructure';
import type { StoredFileIndex, StoredFileRow } from '@libs/infrastructure';
import { FileChecksumException } from '../errors/file-checksum.exception.js';
import { FakeMediaAddress } from '../ports/media-address.fakes.js';
import { LessonMediaAddressResolver } from './lesson-media-address.service.js';

const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 0, 2, 0, 0, 0, 2, 8, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
const checksums = new ChecksumGuard();
const sum = checksums.compute(png);

let storage: InMemoryFileStorage;
let store: FileStore;
let fake: FakeMediaAddress;
let resolver: LessonMediaAddressResolver;
let clock: number;
let fileId: string;

beforeEach(async () => {
  clock = Date.parse('2026-12-28T10:00:00.000Z');
  storage = new InMemoryFileStorage();
  const rows: StoredFileRow[] = [];
  const index: StoredFileIndex = { async save(r) { rows.push(r); }, async find(t, id) { return rows.find((r) => r.tenantId === t && r.id === id) ?? null; } };
  let n = 0;
  store = new FileStore(new FileChecker({ allowed: ['png'], maxBytes: 1000 }), checksums, storage, index, undefined, () => `file_${(n += 1)}`);
  fileId = (await store.put({ tenantId: 't1' }, { name: 'pic.png', bytes: png })).id;
  fake = new FakeMediaAddress({ now: () => clock });
  fake.seed('t1', [fileId]);
  resolver = new LessonMediaAddressResolver({ addresses: fake, files: store, checksums, ttlSeconds: 120 });
});

describe('LessonMediaAddressResolver.resolve', () => {
  it('gives a signed address with a short life to a file whose checksum matches the published one', async () => {
    const out = await resolver.resolve({ tenantId: 't1', files: [{ fileId, checksum: sum }] });
    const a = out.get(fileId);
    expect(a?.expiresAt).toBe('2026-12-28T10:02:00.000Z');
    expect(fake.redeem('t1', a?.address as string)).toBe(fileId);
  });

  it('gives each distinct file one address and asks for a file given twice once', async () => {
    const out = await resolver.resolve({ tenantId: 't1', files: [{ fileId, checksum: sum }, { fileId, checksum: sum }] });
    expect(out.size).toBe(1);
  });

  it('S03: an address used after its time limit is not served', async () => {
    const a = (await resolver.resolve({ tenantId: 't1', files: [{ fileId, checksum: sum }] })).get(fileId);
    clock += 119_000;
    expect(fake.redeem('t1', a?.address as string)).toBe(fileId);
    clock += 1_000;
    expect(fake.redeem('t1', a?.address as string)).toBeUndefined();
  });

  it('S03: a stored file whose bytes changed is refused with FileChecksumException and no address is given', async () => {
    storage.tamper(`t1/${fileId}`, Uint8Array.from([...png, 1]));
    await expect(resolver.resolve({ tenantId: 't1', files: [{ fileId, checksum: sum }] })).rejects.toBeInstanceOf(FileChecksumException);
    expect(fake.redeem('t1', '/signed-files/a1')).toBeUndefined();
  });

  it('S03: a file that differs from the checksum published with the lesson is refused with FileChecksumException', async () => {
    const error = await resolver.resolve({ tenantId: 't1', files: [{ fileId, checksum: 'f'.repeat(64) }] }).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(FileChecksumException);
    expect((error as BaseException).status).toBe(409);
    expect(JSON.stringify((error as BaseException).toBody('r'))).not.toContain(fileId);
  });

  it('gives no address (null) for a file that is not stored or that the file service cannot give an address for', async () => {
    const out = await resolver.resolve({ tenantId: 't1', files: [{ fileId: 'missing', checksum: sum }] });
    expect(out.get('missing')).toBeNull();
    fake.seed('t1', []);
    expect((await resolver.resolve({ tenantId: 't1', files: [{ fileId, checksum: sum }] })).get(fileId)).toBeNull();
  });

  it('does not give another tenant a file: the file store finds nothing and the answer is null', async () => {
    expect((await resolver.resolve({ tenantId: 't2', files: [{ fileId, checksum: sum }] })).get(fileId)).toBeNull();
  });

  it('refuses an answer of the file service that is not as the contract says and passes any other failure on', async () => {
    fake.failNext(new Error('file service down'));
    await expect(resolver.resolve({ tenantId: 't1', files: [{ fileId, checksum: sum }] })).rejects.toThrow('file service down');
    const odd = new LessonMediaAddressResolver({ addresses: { signedAddress: async () => ({ address: 'https://who@x.example.test/a', expiresAt: 'now' }) }, files: store, checksums });
    await expect(odd.resolve({ tenantId: 't1', files: [{ fileId, checksum: sum }] })).rejects.toThrow(/contract/);
  });

  it('refuses a missing tenant and a file entry that is not a file id and a checksum', async () => {
    await expect(resolver.resolve({ tenantId: ' ', files: [] })).rejects.toThrow(/tenant/);
    await expect(resolver.resolve({ tenantId: 't1', files: [{ fileId: '', checksum: sum }] })).rejects.toThrow(/file/);
  });
});
