/**
 * @file    pdf-render.fakes.spec.ts
 * @module  Certificates
 * @story   US-CUS07-011
 * @subtask ST-CUS07-011-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the stand-in PDF maker answers as the port says, keeps every call so a test can see what was printed, can be told what to return (seed) and can be made
 * to fail once (failNext).
 */
import { describe, expect, it } from 'vitest';
import { StubPdfRender } from './pdf-render.fakes.js';
import { isRenderOutput } from './pdf-render.port.js';

const input = (over: Record<string, unknown> = {}) => ({ kind: 'pdf', language: 'en', fields: { holderName: 'Asha K', serial: 'SR-2027-000123' }, ...over }) as never;

describe('StubPdfRender', () => {
  it('gives bytes with the right content type for each kind, holding the text of the fields', async () => {
    const stub = new StubPdfRender();
    const pdf = await stub.render(input());
    const img = await stub.render(input({ kind: 'share_image' }));
    expect(pdf.contentType).toBe('application/pdf');
    expect(img.contentType).toBe('image/png');
    expect(new TextDecoder().decode(pdf.bytes)).toContain('SR-2027-000123');
    expect(isRenderOutput(pdf, 'pdf') && isRenderOutput(img, 'share_image')).toBe(true);
  });

  it('keeps each call (a copy) so a test can read what was printed', async () => {
    const stub = new StubPdfRender();
    await stub.render(input());
    expect(stub.calls).toHaveLength(1);
    expect(stub.calls[0]?.fields.holderName).toBe('Asha K');
    expect(() => { (stub.calls as unknown[]).push(1); }).toThrow();
  });

  it('gives what seed says, the same for each call, as bytes of its own', async () => {
    const stub = new StubPdfRender();
    stub.seed({ bytes: new Uint8Array([9, 9, 9]), contentType: 'application/pdf' });
    const a = await stub.render(input());
    a.bytes[0] = 0;
    expect(Array.from((await stub.render(input())).bytes)).toEqual([9, 9, 9]);
  });

  it('refuses a seed that is not as the port says', () => {
    expect(() => new StubPdfRender().seed({ bytes: new Uint8Array(0), contentType: 'application/pdf' })).toThrow(/not as the port says/);
  });

  it('failNext makes the next call fail once, then it works again', async () => {
    const stub = new StubPdfRender();
    stub.failNext(new Error('tool down'));
    await expect(stub.render(input())).rejects.toThrow('tool down');
    await expect(stub.render(input())).resolves.toBeTruthy();
  });

  it('refuses an input that is not as the port says', async () => {
    await expect(new StubPdfRender().render(input({ kind: 'zip' }))).rejects.toThrow(/not as the port says/);
  });
});
