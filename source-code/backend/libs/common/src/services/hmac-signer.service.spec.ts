/**
 * @file    hmac-signer.service.spec.ts
 * @module  Common
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-06
 * @tc      TC-PLT01-004-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a signature is an HMAC-SHA256 value made with a key from the key service; the same input gives the same signature,
 * any change of the input, the signature or the key makes the check fail, and a weak key or an odd signature is refused.
 */
import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { HmacSigner } from './hmac-signer.service.js';

const keys: Record<string, Buffer> = { 'doc-sign': Buffer.alloc(32, 7), 'doc-sign-2': Buffer.alloc(32, 9), weak: Buffer.alloc(8, 1) };
const provider = { async getKey(name: string) { const k = keys[name]; if (!k) throw new Error('no such key'); return k; } };
const signer = new HmacSigner(provider);
const data = new TextEncoder().encode('certificate of Asha, score 92');

describe('HmacSigner.sign', () => {
  it('gives the HMAC-SHA256 value of the data as 64 lower-case hex characters', async () => {
    const sig = await signer.sign(data, 'doc-sign');
    expect(sig).toMatch(/^[0-9a-f]{64}$/);
    expect(sig).toBe(createHmac('sha256', keys['doc-sign'] as Buffer).update(data).digest('hex'));
  });

  it('takes text too, as its UTF-8 bytes', async () => {
    expect(await signer.sign('abc', 'doc-sign')).toBe(await signer.sign(new TextEncoder().encode('abc'), 'doc-sign'));
  });

  it('gives another signature for another key or another input', async () => {
    const a = await signer.sign(data, 'doc-sign');
    expect(await signer.sign(data, 'doc-sign-2')).not.toBe(a);
    expect(await signer.sign(new TextEncoder().encode('certificate of Asha, score 93'), 'doc-sign')).not.toBe(a);
  });

  it('refuses a key under 32 bytes, a missing key and a key name that is not plain', async () => {
    await expect(signer.sign(data, 'weak')).rejects.toThrow('too short');
    await expect(signer.sign(data, 'none')).rejects.toThrow();
    for (const bad of ['', '../x', 'a b', 'a/b', 'x'.repeat(65)]) await expect(signer.sign(data, bad)).rejects.toThrow('key name');
  });

  it('refuses data that is not text or bytes', async () => {
    for (const bad of [null, undefined, 5, {}, ['a']]) await expect(signer.sign(bad as never, 'doc-sign')).rejects.toThrow('data');
  });
});

describe('HmacSigner.verify', () => {
  it('accepts the signature it made', async () => {
    expect(await signer.verify(data, await signer.sign(data, 'doc-sign'), 'doc-sign')).toBe(true);
  });

  it('fails when the data changed by one byte', async () => {
    const sig = await signer.sign(data, 'doc-sign');
    const changed = Uint8Array.from(data);
    changed[0] = (changed[0] ?? 0) ^ 1;
    expect(await signer.verify(changed, sig, 'doc-sign')).toBe(false);
  });

  it('fails with another key', async () => {
    expect(await signer.verify(data, await signer.sign(data, 'doc-sign'), 'doc-sign-2')).toBe(false);
  });

  it.each(['', 'abc', 'G'.repeat(64), 'a'.repeat(63), 'a'.repeat(65), 'A'.repeat(64), undefined, null, 5])('fails for an odd signature %j', async (sig) => {
    expect(await signer.verify(data, sig as never, 'doc-sign')).toBe(false);
  });

  it('fails (and does not throw) when the key is missing or weak, so a broken setup never passes a document', async () => {
    const sig = await signer.sign(data, 'doc-sign');
    expect(await signer.verify(data, sig, 'none')).toBe(false);
    expect(await signer.verify(data, sig, 'weak')).toBe(false);
  });

  it('fails when the data is not text or bytes', async () => {
    expect(await signer.verify(null as never, 'a'.repeat(64), 'doc-sign')).toBe(false);
  });
});
