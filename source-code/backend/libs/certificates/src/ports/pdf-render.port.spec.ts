/**
 * @file    pdf-render.port.spec.ts
 * @module  Certificates
 * @story   US-CUS07-011
 * @subtask ST-CUS07-011-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the contract of the PDF maker door, checked by its guards (the stand-in is tested in its own card): what goes in (a kind, a language and text fields only) and what comes back (bytes and a
 * content type that fits the kind); the guards refuse anything else.
 */
import { describe, expect, it } from 'vitest';
import { isRenderInput, isRenderOutput } from './pdf-render.port.js';

const input = { kind: 'pdf', language: 'en', fields: { holderName: 'Asha K', serial: 'SR-2027-000123' } };

describe('isRenderInput (what the caller gives)', () => {
  it('accepts a kind, a language and a map of text fields', () => {
    expect(isRenderInput(input)).toBe(true);
    expect(isRenderInput({ ...input, kind: 'share_image' })).toBe(true);
  });
  it('refuses a kind or language that is not named, a field that is not text and an extra key', () => {
    for (const bad of [null, 'x', { ...input, kind: 'zip' }, { ...input, language: '' }, { ...input, fields: { a: 1 } }, { ...input, fields: null }, { ...input, script: 'x' }]) expect(isRenderInput(bad)).toBe(false);
  });
});

describe('isRenderOutput (what the maker gives back)', () => {
  it('accepts bytes with the content type of the kind', () => {
    expect(isRenderOutput({ bytes: new Uint8Array([1, 2]), contentType: 'application/pdf' }, 'pdf')).toBe(true);
    expect(isRenderOutput({ bytes: new Uint8Array([1]), contentType: 'image/png' }, 'share_image')).toBe(true);
  });
  it('refuses empty bytes, a wrong content type for the kind, text instead of bytes and an extra key', () => {
    for (const bad of [null, { bytes: new Uint8Array(0), contentType: 'application/pdf' }, { bytes: new Uint8Array([1]), contentType: 'image/png' }, { bytes: 'abc', contentType: 'application/pdf' }, { bytes: new Uint8Array([1]), contentType: 'application/pdf', url: 'x' }]) expect(isRenderOutput(bad, 'pdf')).toBe(false);
  });
});
