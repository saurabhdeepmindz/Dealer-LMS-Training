/**
 * @file    pdf-address.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS07-003
 * @subtask ST-CUS07-003-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the answer of the PDF address call holds only the state, the address and when it ends; the storage path, the checksum and any other field of the input
 * never come out; a result that is not shaped as expected is refused.
 */
import { describe, expect, it } from 'vitest';
import { PdfAddressTransformer } from './pdf-address.transformer.js';

const ready = { state: 'ready' as const, address: 'https://files.example.com/x?for=c1', expiresAt: '2027-03-01T10:05:00.000Z', expiresInSeconds: 300 };
const wire = { state: 'READY', address: ready.address, expiresInSeconds: 300 };

describe('PdfAddressTransformer.toView', () => {
  it('answers the ready state with address and end time', () => {
    expect(new PdfAddressTransformer().toView(ready)).toEqual({ data: wire });
  });
  it('answers the preparing state with the state only', () => {
    expect(new PdfAddressTransformer().toView({ state: 'preparing' })).toEqual({ data: { state: 'PREPARING' } });
  });
  it('never lets the storage path, checksum or another field come out', () => {
    const dirty = { ...ready, file_ref: 'ref-1', fileRef: 'ref-1', checksum: 'abc', tenant_id: 't1', customerId: 'c2' } as never;
    const out = JSON.stringify(new PdfAddressTransformer().toView(dirty));
    expect(out).not.toMatch(/ref-1|abc|t1|c2|checksum/);
  });
  it('refuses a result that is not shaped as expected', () => {
    const t = new PdfAddressTransformer();
    for (const bad of [null, undefined, 'x', {}, { state: 'other' }, { state: 'ready' }, { ...ready, address: '' }, { ...ready, expiresInSeconds: 0 }, { ...ready, expiresInSeconds: 'soon' }]) {
      expect(() => t.toView(bad as never), JSON.stringify(bad)).toThrow(/PdfAddressTransformer/);
    }
  });
});
