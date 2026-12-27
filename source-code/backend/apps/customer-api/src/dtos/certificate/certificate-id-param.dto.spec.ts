/**
 * @file    certificate-id-param.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS07-003
 * @subtask ST-CUS07-003-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the path value of the certificate routes accepts one certificate id in the shape of a UUID and refuses anything else by name (a made-up text, an empty value,
 * an injection text, a missing id); unknown fields are refused.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { CertificateIdParamDto } from './certificate-id-param.dto.js';

const pipe = new StrictValidationPipe(CertificateIdParamDto.schemas);
const run = (v: unknown) => pipe.transform(v, { type: 'param' });
const fieldOf = (v: unknown): string[] => {
  try { run(v); } catch (e) { return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field); }
  return [];
};
const ID = '3f2b8c1e-5a4d-4e6f-8a9b-0c1d2e3f4a5b';

describe('CertificateIdParamDto', () => {
  it('accepts one certificate id', () => {
    expect(run({ certificateId: ID })).toEqual({ certificateId: ID });
  });
  it('refuses a value that is not a UUID, by name', () => {
    for (const certificateId of ['', 'abc', '1', `${ID}x`, "' or 1=1 --", '../etc/passwd', 12, null, undefined, [ID]]) expect(fieldOf({ certificateId }), String(certificateId)).toEqual(['certificateId']);
  });
  it('refuses a field that is not listed', () => {
    expect(fieldOf({ certificateId: ID, customerId: 'c2' })).toContain('customerId');
  });
});
