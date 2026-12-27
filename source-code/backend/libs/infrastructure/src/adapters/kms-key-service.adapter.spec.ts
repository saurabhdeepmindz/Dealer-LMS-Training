/**
 * @file    kms-key-service.adapter.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-05
 * @tc      TC-PLT01-008-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: keys come from the key service by name; a missing, short or failing key is an error, never a default key.
 */
import { describe, expect, it } from 'vitest';
import { KeyServicePort } from '../ports/key-service.port.js';
import { KmsKeyServiceAdapter, type KmsLike } from './kms-key-service.adapter.js';

function fakeKms(over: Partial<KmsLike> = {}): KmsLike & { asked: string[] } {
  const asked: string[] = [];
  return {
    asked,
    async fetchKey(name: string) { asked.push(name); return Buffer.alloc(32, 5); },
    async activeKeyId() { return 'key-2026-12'; },
    ...over,
  };
}

describe('KmsKeyServiceAdapter', () => {
  it('is a KeyServicePort', () => {
    expect(new KmsKeyServiceAdapter(fakeKms())).toBeInstanceOf(KeyServicePort);
  });

  it('returns the key bytes the key service gives for a name', async () => {
    const kms = fakeKms();
    const key = await new KmsKeyServiceAdapter(kms).getKey('token-hash');
    expect(key.length).toBe(32);
    expect(kms.asked).toEqual(['token-hash']);
  });

  it('returns a copy, so a caller cannot change what is kept', async () => {
    const shared = Buffer.alloc(32, 5);
    const adapter = new KmsKeyServiceAdapter(fakeKms({ fetchKey: async () => shared }));
    (await adapter.getKey('a')).fill(0);
    expect(shared[0]).toBe(5);
  });

  it('refuses a name that is empty or not plain (letters, digits, dot, dash, underscore)', async () => {
    const adapter = new KmsKeyServiceAdapter(fakeKms());
    for (const bad of ['', '../etc', 'a b', 'x'.repeat(65), 5 as unknown as string]) {
      await expect(adapter.getKey(bad)).rejects.toThrow(/key name/);
    }
  });

  it('refuses a key shorter than 32 bytes or an empty answer', async () => {
    for (const k of [Buffer.alloc(16), Buffer.alloc(0), null as unknown as Buffer]) {
      const adapter = new KmsKeyServiceAdapter(fakeKms({ fetchKey: async () => k }));
      await expect(adapter.getKey('a')).rejects.toThrow(/key/);
    }
  });

  it('lets a failure of the key service reach the caller (no default key)', async () => {
    const adapter = new KmsKeyServiceAdapter(fakeKms({ fetchKey: async () => { throw new Error('down'); } }));
    await expect(adapter.getKey('a')).rejects.toThrow('down');
  });

  it('gives the id of the key to use now, and refuses an empty id', async () => {
    expect(await new KmsKeyServiceAdapter(fakeKms()).currentKeyId()).toBe('key-2026-12');
    await expect(new KmsKeyServiceAdapter(fakeKms({ activeKeyId: async () => '' })).currentKeyId()).rejects.toThrow(/key id/);
  });
});
