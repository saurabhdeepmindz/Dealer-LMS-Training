/**
 * @file    document-signer.service.spec.ts
 * @module  Certificates
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-07
 * @tc      TC-PLT01-004-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a signed document carries the fingerprint of its bytes and a signature over the fingerprint, the tenant, the
 * document, the signer and the time; the check fails when the document, any of these values or the signature is changed.
 */
import { describe, expect, it } from 'vitest';
import { HmacSigner } from '@libs/common';
import { DocumentSigner } from './document-signer.service.js';
import type { SignedDocument } from './document-signer.service.js';

const keys = { async getKey(name: string) { if (name !== 'doc-sign') throw new Error('no such key'); return Buffer.alloc(32, 5); } };
const signer = new DocumentSigner(new HmacSigner(keys), () => new Date('2026-12-27T10:00:00.000Z'));
const doc = new TextEncoder().encode('%PDF-1.7 certificate of Asha, score 92 %%EOF');
const meta = { tenantId: 't1', documentId: 'cert_42', signerId: 'u_7' };

describe('DocumentSigner.sign', () => {
  it('returns the fingerprint of the bytes, the facts that were signed and a signature', async () => {
    const s = await signer.sign(doc, meta);
    expect(s.documentDigest).toMatch(/^[0-9a-f]{64}$/);
    expect(s).toMatchObject({ ...meta, signedAt: '2026-12-27T10:00:00.000Z', keyName: 'doc-sign' });
    expect(s.signature).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(s)).not.toContain('score 92');
  });

  it('is the same for the same input and different for another document', async () => {
    const a = await signer.sign(doc, meta);
    expect(await signer.sign(doc, meta)).toEqual(a);
    const other = await signer.sign(new TextEncoder().encode('another'), meta);
    expect(other.signature).not.toBe(a.signature);
  });

  it('refuses facts that are missing or not plain words, and bytes that are not a byte array', async () => {
    for (const bad of [{ ...meta, tenantId: '' }, { ...meta, documentId: '../x' }, { ...meta, signerId: 'a b' }, { ...meta, tenantId: undefined }]) {
      await expect(signer.sign(doc, bad as never)).rejects.toThrow('facts');
    }
    await expect(signer.sign('text' as never, meta)).rejects.toThrow('bytes');
    await expect(signer.sign(new Uint8Array(0), meta)).rejects.toThrow('bytes');
  });
});

describe('DocumentSigner.verify', () => {
  it('accepts the document it signed', async () => {
    expect(await signer.verify(doc, await signer.sign(doc, meta))).toBe(true);
  });

  it('fails when one byte of the document changed after signing', async () => {
    const s = await signer.sign(doc, meta);
    const changed = Uint8Array.from(doc);
    changed[10] = (changed[10] ?? 0) ^ 1;
    expect(await signer.verify(changed, s)).toBe(false);
  });

  it('fails when the document is replaced and its fingerprint is rewritten to match (the signature no longer fits)', async () => {
    const s = await signer.sign(doc, meta);
    const forged = new TextEncoder().encode('forged certificate');
    const rewritten = { ...s, documentDigest: (await signer.sign(forged, meta)).documentDigest };
    expect(await signer.verify(forged, rewritten)).toBe(false);
  });

  it.each<[string, Partial<SignedDocument>]>([
    ['the tenant', { tenantId: 't2' }],
    ['the document id', { documentId: 'cert_43' }],
    ['the signer', { signerId: 'u_8' }],
    ['the time', { signedAt: '2026-12-28T10:00:00.000Z' }],
    ['the key name', { keyName: 'other' }],
    ['the signature', { signature: 'f'.repeat(64) }],
  ])('fails when %s is changed after signing', async (_n, change) => {
    const s = await signer.sign(doc, meta);
    expect(await signer.verify(doc, { ...s, ...change })).toBe(false);
  });

  it('fails for anything that is not a signed document, and never throws', async () => {
    for (const bad of [null, undefined, 'x', 5, {}, { signature: 'a' }, []]) expect(await signer.verify(doc, bad as never)).toBe(false);
    expect(await signer.verify(null as never, await signer.sign(doc, meta))).toBe(false);
  });

  it('fails when the signing key is not available (a broken setup never passes a document)', async () => {
    const s = await signer.sign(doc, meta);
    const broken = new DocumentSigner(new HmacSigner({ getKey: async () => { throw new Error('down'); } }));
    expect(await broken.verify(doc, s)).toBe(false);
  });
});
