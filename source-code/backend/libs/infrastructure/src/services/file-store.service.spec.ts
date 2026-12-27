/**
 * @file    file-store.service.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-04
 * @tc      TC-PLT01-004-S01, TC-PLT01-004-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the file store checks a file, takes its checksum, keeps it under `<tenant>/<id>` outside the web path and saves
 * the reference row; on read it finds the file only for its own tenant, checks the checksum and refuses a changed file.
 */
import { describe, expect, it } from 'vitest';
import { FileRefusedException } from '../errors/file-refused.exception.js';
import { InMemoryFileStorage } from '../ports/file-storage.fakes.js';
import { ChecksumGuard } from './checksum-guard.service.js';
import { FileChecker } from './file-checker.service.js';
import { FileStore } from './file-store.service.js';
import type { FileEvent, StoredFileIndex, StoredFileRow } from './file-store.service.js';

const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 0, 2, 0, 0, 0, 2, 8, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);

function world(options: { failSave?: boolean; failEvents?: boolean } = {}) {
  const storage = new InMemoryFileStorage();
  const rows: StoredFileRow[] = [];
  const events: FileEvent[] = [];
  const index: StoredFileIndex = {
    async save(row) {
      if (options.failSave) throw new Error('database down');
      rows.push(row);
    },
    async find(tenantId, id) {
      return rows.find((r) => r.tenantId === tenantId && r.id === id) ?? null;
    },
  };
  let n = 0;
  const store = new FileStore(
    new FileChecker({ allowed: ['png'], maxBytes: 1000 }),
    new ChecksumGuard(),
    storage,
    index,
    { record: async (e) => { if (options.failEvents) throw new Error('log down'); events.push(e); } },
    () => `file_${(n += 1)}`,
    () => new Date('2026-12-27T10:00:00Z'),
  );
  return { store, storage, rows, events };
}
const t1 = { tenantId: 't1', userId: 'u1' };
const t2 = { tenantId: 't2', userId: 'u2' };

describe('FileStore.put', () => {
  it('checks, fingerprints, stores outside the web path under tenant/id and saves the reference row (no bytes in the row)', async () => {
    const { store, storage, rows } = world();
    const out = await store.put(t1, { name: 'logo.png', bytes: png });
    expect(out).toEqual({ id: 'file_1', kind: 'png', size: png.length });
    expect(rows).toEqual([{ id: 'file_1', tenantId: 't1', storageKey: 't1/file_1', kind: 'png', size: png.length, checksum: new ChecksumGuard().compute(png), createdAt: new Date('2026-12-27T10:00:00Z') }]);
    expect(await storage.get('t1/file_1')).toEqual(png);
    expect(JSON.stringify(rows)).not.toContain('logo.png');
  });

  it('refuses a bad file before anything is stored, and records the refusal', async () => {
    const { store, storage, rows, events } = world();
    await expect(store.put(t1, { name: 'logo.png', bytes: new TextEncoder().encode('<?php ?>') })).rejects.toBeInstanceOf(FileRefusedException);
    await expect(store.put(t1, { name: '../x.png', bytes: png })).rejects.toBeInstanceOf(FileRefusedException);
    expect(rows).toEqual([]);
    expect(await storage.get('t1/file_1')).toBeNull();
    expect(events.map((e) => e.what)).toEqual(['file refused', 'file refused']);
    expect(JSON.stringify(events)).not.toContain('<?php');
  });

  it('removes the stored file again when the reference row cannot be saved (no file without a row)', async () => {
    const { store, storage } = world({ failSave: true });
    await expect(store.put(t1, { name: 'logo.png', bytes: png })).rejects.toThrow('database down');
    expect(await storage.get('t1/file_1')).toBeNull();
  });

  it('refuses a caller without a tenant or one whose tenant is not a plain word', async () => {
    const { store } = world();
    for (const tenantId of ['', 'a/b', '../x', 'a b']) {
      await expect(store.put({ tenantId, userId: 'u' }, { name: 'logo.png', bytes: png })).rejects.toThrow();
    }
  });

  it('a failure of the event log does not hide the refusal', async () => {
    const { store } = world({ failEvents: true });
    await expect(store.put(t1, { name: 'x.png', bytes: new Uint8Array([1]) })).rejects.toBeInstanceOf(FileRefusedException);
  });
});

describe('FileStore.get', () => {
  it('gives the file back to its own tenant, after the checksum check', async () => {
    const { store } = world();
    const { id } = await store.put(t1, { name: 'logo.png', bytes: png });
    expect(await store.get(t1, id)).toEqual({ bytes: png, kind: 'png', size: png.length });
  });

  it('another tenant gets the same answer as for a file that does not exist', async () => {
    const { store } = world();
    const { id } = await store.put(t1, { name: 'logo.png', bytes: png });
    const other = await store.get(t2, id).catch((e: FileRefusedException) => e);
    const none = await store.get(t1, 'file_999').catch((e: FileRefusedException) => e);
    expect((other as FileRefusedException).reason).toBe('missing');
    expect((other as FileRefusedException).toBody('r')).toEqual((none as FileRefusedException).toBody('r'));
  });

  it('refuses a changed file (409) and records it', async () => {
    const { store, storage, events } = world();
    const { id } = await store.put(t1, { name: 'logo.png', bytes: png });
    storage.tamper('t1/file_1', Uint8Array.from([...png, 1]));
    const err = await store.get(t1, id).catch((e: FileRefusedException) => e);
    expect((err as FileRefusedException).status).toBe(409);
    expect((err as FileRefusedException).reason).toBe('changed');
    expect(events.at(-1)?.what).toBe('file changed');
  });

  it('refuses a file whose bytes are gone, and a row whose key points into another tenant', async () => {
    const { store, storage, rows } = world();
    const { id } = await store.put(t1, { name: 'logo.png', bytes: png });
    await storage.remove('t1/file_1');
    expect(((await store.get(t1, id).catch((e) => e)) as FileRefusedException).reason).toBe('missing');
    rows[0] = { ...(rows[0] as StoredFileRow), storageKey: 't2/file_1' };
    expect(((await store.get(t1, id).catch((e) => e)) as FileRefusedException).reason).toBe('missing');
  });

  it('refuses an id that is not a plain word', async () => {
    const { store } = world();
    for (const bad of ['', '../x', 'a/b', 5, null]) expect(((await store.get(t1, bad as never).catch((e) => e)) as FileRefusedException).reason).toBe('missing');
  });
});
