/**
 * @file    certificate-render.message.spec.ts
 * @module  BackgroundWorker
 * @story   US-CUS07-011
 * @subtask ST-CUS07-011-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the render message holds one certificate id and nothing else; it is read as plain data against a fixed schema, so a changed key, a type name, a wrong type,
 * an unknown field, a bad id or text that is not JSON is refused, and the same message always reads the same way.
 */
import { describe, expect, it } from 'vitest';
import { PlainDataReader } from '@libs/core';
import { CertificateRenderMessage } from './certificate-render.message.js';

const reader = new PlainDataReader();
const parse = (body: unknown) => CertificateRenderMessage.parse(body, reader);

describe('CertificateRenderMessage', () => {
  it('names the effect the outbox queues', () => {
    expect(CertificateRenderMessage.EFFECT).toBe('certificate.render');
  });
  it('reads a message with one certificate id, as text or as an already parsed object', () => {
    expect(parse('{"certificateId":"3f2b8c1e-5a4d-4e6f-8a9b-0c1d2e3f4a5b"}')).toEqual({ certificateId: '3f2b8c1e-5a4d-4e6f-8a9b-0c1d2e3f4a5b' });
    expect(parse({ certificateId: 'cert-1' })).toEqual({ certificateId: 'cert-1' });
  });
  it('refuses an unknown field, a type name, a missing id, a bad id or a wrong type', () => {
    for (const bad of [{}, { certificateId: '' }, { certificateId: 'a b' }, { certificateId: 5 }, { certificateId: 'x'.repeat(65) }, { certificateId: 'c1', tenantId: 't2' }, { certificateId: 'c1', $type: 'Evil' }, { certificateId: 'c1', constructor: 1 }, '[]', 'not json', null, undefined]) {
      expect(() => parse(bad), JSON.stringify(bad)).toThrow();
    }
  });
});
