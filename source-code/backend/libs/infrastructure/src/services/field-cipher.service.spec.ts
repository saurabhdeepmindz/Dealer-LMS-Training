/**
 * @file    field-cipher.service.spec.ts
 * @module  Infrastructure
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-08
 * @tc      TC-CUS01-003-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: name and mobile number are encrypted with an authenticated cipher, the key comes from the key service, the stored form holds nothing readable, and a changed, moved or foreign value fails the check and shows nothing.
 */
import { describe, expect, it } from 'vitest';
import { FieldCipher } from './field-cipher.service.js';

const keyService = (current = 'k1', asked: string[] = []) => ({
  async currentKeyId() { return current; },
  async getKey(name: string) { asked.push(name); return Buffer.alloc(32, name.endsWith('k2') ? 8 : 4); },
});
const cipher = (current = 'k1', asked: string[] = []) => new FieldCipher(keyService(current, asked));

describe('FieldCipher.encrypt', () => {
  it('gives the stored form key id, iv and value, and the plain text is not in it', async () => {
    const stored = await cipher().encrypt('Asha Verma', 'customer.name');
    expect(stored).toMatch(/^k1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]+$/);
    expect(stored).not.toContain('Asha');
    expect(Buffer.from(stored.split('.')[2]!, 'base64url').toString('utf8')).not.toContain('Asha');
  });

  it('uses a new random value for each call: the same text never gives the same stored form', async () => {
    const c = cipher();
    expect(await c.encrypt('9876543210', 'customer.mobile')).not.toBe(await c.encrypt('9876543210', 'customer.mobile'));
  });

  it('gets the data key from the key service by name and holds no key itself', async () => {
    const asked: string[] = [];
    await cipher('k1', asked).encrypt('x');
    expect(asked).toEqual(['field-data-k1']);
  });

  it('refuses nothing to encrypt, an unusable key id and a key that is too short', async () => {
    await expect(cipher().encrypt('')).rejects.toThrow(/nothing to encrypt/);
    await expect(cipher().encrypt(undefined as never)).rejects.toThrow(/nothing to encrypt/);
    await expect(cipher('bad.id').encrypt('x')).rejects.toThrow(/key id/);
    const weak = new FieldCipher({ async currentKeyId() { return 'k1'; }, async getKey() { return Buffer.alloc(8); } });
    await expect(weak.encrypt('x')).rejects.toThrow(/too short/);
  });
});

describe('FieldCipher.decrypt', () => {
  it('gives the plain text back, including accents and long text', async () => {
    const c = cipher();
    for (const text of ['Asha Verma', 'Zoë Müller-Šimić', 'ए'.repeat(300), '9876543210']) expect(await c.decrypt(await c.encrypt(text, 'customer.name'), 'customer.name')).toBe(text);
  });

  it('still opens a value made under an older key id while new values use the current one', async () => {
    const old = await cipher('k1').encrypt('Asha', 'customer.name');
    const now = cipher('k2');
    expect(await now.decrypt(old, 'customer.name')).toBe('Asha');
    expect((await now.encrypt('Asha', 'customer.name')).startsWith('k2.')).toBe(true);
  });

  it('fails the check for a changed value, a changed tag, a moved field and another key, and shows nothing of the value', async () => {
    const c = cipher();
    const stored = await c.encrypt('Asha Verma', 'customer.name');
    const [id, iv, body] = stored.split('.') as [string, string, string];
    const flipped = `${id}.${iv}.${body.slice(0, 5)}${body[5] === 'A' ? 'B' : 'A'}${body.slice(6)}`;
    const attempts: Array<[string, string]> = [[flipped, 'customer.name'], [`${id}.${iv}.${body.slice(0, -2)}AA`, 'customer.name'], [stored, 'customer.mobile'], [stored.replace('k1.', 'k2.'), 'customer.name']];
    for (const [bad, ctx] of attempts) {
      const err = (await c.decrypt(bad, ctx).catch((e: unknown) => e)) as Error;
      expect(err.message).toBe('FieldCipher: the stored value cannot be read');
      expect(JSON.stringify(err)).not.toMatch(/Asha|Verma/);
    }
  });

  it('refuses a value that is not in the stored form: empty, cut, extra parts, not text, bad characters', async () => {
    const c = cipher();
    for (const bad of ['', 'k1', 'k1.a', 'k1.a.b.c', undefined, null, 42, 'k1.!!.@@', 'k1..', `k1.${'A'.repeat(16)}.AAAA`]) {
      await expect(c.decrypt(bad as never)).rejects.toThrow('FieldCipher: the stored value cannot be read');
    }
  });

  it('never writes the value or the key to the console while it works or fails', async () => {
    const seen: string[] = [];
    const orig = { log: console.log, warn: console.warn, error: console.error, info: console.info };
    for (const k of ['log', 'warn', 'error', 'info'] as const) console[k] = (...a: unknown[]) => { seen.push(a.join(' ')); };
    try {
      const c = cipher();
      const stored = await c.encrypt('Asha Verma', 'customer.name');
      await c.decrypt(stored, 'customer.name');
      await c.decrypt(`${stored}x`, 'customer.name').catch(() => undefined);
    } finally {
      Object.assign(console, orig);
    }
    expect(seen).toEqual([]);
  });
});
