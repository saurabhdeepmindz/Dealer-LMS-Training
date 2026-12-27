/**
 * @file    file-storage.port.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-02
 * @tc      TC-PLT01-004-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the file store is a port; a bare port refuses every call; a storage key is `<tenant>/<id>` of plain characters
 * (no path parts); the in-memory version keeps copies, never overwrites a stored file and says nothing for a missing one.
 */
import { describe, expect, it } from 'vitest';
import { FileStoragePort } from './file-storage.port.js';
import { InMemoryFileStorage } from './file-storage.fakes.js';

const bytes = (...n: number[]) => new Uint8Array(n);

describe('FileStoragePort', () => {
  it('a bare port refuses every call, so a missing binding never looks like a stored file', async () => {
    const port = new FileStoragePort();
    await expect(port.put('t1/f1', bytes(1))).rejects.toThrow('not bound');
    await expect(port.get('t1/f1')).rejects.toThrow('not bound');
    await expect(port.remove('t1/f1')).rejects.toThrow('not bound');
  });

  it.each(['t1/f1', 'tenant-9/0b9a4b2e_7c1c', 'A/B'])('accepts the key %s', (key) => {
    expect(() => FileStoragePort.assertKey(key)).not.toThrow();
  });

  it.each(['', 'f1', '../f1', 't1/../f1', 't1/f1/extra', '/t1/f1', 't1//f1', 't 1/f1', 't1/f1\n', 't1/f1.png', 'C:\\f1', 't1/' + 'a'.repeat(65), 5, null])(
    'refuses the key %j',
    (key) => {
      expect(() => FileStoragePort.assertKey(key as never)).toThrow();
    },
  );

  it('the in-memory version stores and gives back the bytes', async () => {
    const s = new InMemoryFileStorage();
    await s.put('t1/f1', bytes(1, 2, 3));
    expect(await s.get('t1/f1')).toEqual(bytes(1, 2, 3));
  });

  it('keeps a copy: changing the bytes after put or after get does not change what is stored', async () => {
    const s = new InMemoryFileStorage();
    const original = bytes(1, 2, 3);
    await s.put('t1/f1', original);
    original[0] = 99;
    const read = (await s.get('t1/f1')) as Uint8Array;
    expect(read[0]).toBe(1);
    read[1] = 99;
    expect((await s.get('t1/f1'))?.[1]).toBe(2);
  });

  it('refuses to put over a stored file (a stored file is never replaced)', async () => {
    const s = new InMemoryFileStorage();
    await s.put('t1/f1', bytes(1));
    await expect(s.put('t1/f1', bytes(2))).rejects.toThrow('already');
    expect(await s.get('t1/f1')).toEqual(bytes(1));
  });

  it('gives null for a missing file and removes a file', async () => {
    const s = new InMemoryFileStorage();
    expect(await s.get('t1/none')).toBeNull();
    await s.put('t1/f1', bytes(1));
    await s.remove('t1/f1');
    expect(await s.get('t1/f1')).toBeNull();
    await expect(s.remove('t1/f1')).resolves.toBeUndefined();
  });

  it('checks the key on every call', async () => {
    const s = new InMemoryFileStorage();
    await expect(s.put('../x', bytes(1))).rejects.toThrow();
    await expect(s.get('../x')).rejects.toThrow();
    await expect(s.remove('../x')).rejects.toThrow();
  });

  it('refuses bytes that are not a byte array', async () => {
    await expect(new InMemoryFileStorage().put('t1/f1', 'text' as never)).rejects.toThrow();
  });

  it('can tamper-seed a stored file for tests (the way a changed file is made)', async () => {
    const s = new InMemoryFileStorage();
    await s.put('t1/f1', bytes(1));
    s.tamper('t1/f1', bytes(9));
    expect(await s.get('t1/f1')).toEqual(bytes(9));
  });
});
