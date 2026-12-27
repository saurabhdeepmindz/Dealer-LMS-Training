/**
 * @file    certificate-design-reader.service.spec.ts
 * @module  Certificates
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-05
 * @tc      supporting unit test (TC-CUS07-002-J08, TC-CUS07-002-J09 are shown in the view service)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: reads the tenant's certificate name, wording, logo and design through the settings door; with nothing set it gives the placeholder wording and the name
 * "Safety Ready certificate"; it gives plain text and a logo reference only, ignores a value of the wrong type, and reads one tenant only.
 */
import { describe, expect, it } from 'vitest';
import { CertificateDesignReader, DEFAULT_CERTIFICATE_DESIGN } from './certificate-design-reader.service.js';
import { InMemoryTenantDesign } from '../ports/tenant-design.fakes.js';

const setup = () => {
  const source = new InMemoryTenantDesign();
  return { source, reader: new CertificateDesignReader(source) };
};

describe('CertificateDesignReader.read', () => {
  it('gives the placeholder wording and the name Safety Ready certificate when the tenant has set nothing', async () => {
    const { reader } = setup();
    const d = await reader.read('t1');
    expect(d.certificateName).toBe('Safety Ready certificate');
    expect(d).toEqual(DEFAULT_CERTIFICATE_DESIGN);
    expect(d.wording.length).toBeGreaterThan(10);
  });

  it('gives the values the tenant has set and the default for each one it has not set', async () => {
    const { source, reader } = setup();
    source.seed('t1', { certificateName: 'Road Safety Pass', logo: 'logos/t1.png', designRef: 'design-7' });
    const d = await reader.read('t1');
    expect([d.certificateName, d.logo, d.designRef]).toEqual(['Road Safety Pass', 'logos/t1.png', 'design-7']);
    expect(d.wording).toBe(DEFAULT_CERTIFICATE_DESIGN.wording);
    expect(d.issuer).toBe(DEFAULT_CERTIFICATE_DESIGN.issuer);
  });

  it('uses the new value at the next read (a change in settings is seen, nothing is kept)', async () => {
    const { source, reader } = setup();
    source.seed('t1', { certificateName: 'First' });
    expect((await reader.read('t1')).certificateName).toBe('First');
    source.seed('t1', { certificateName: 'Second' });
    expect((await reader.read('t1')).certificateName).toBe('Second');
  });

  it('keeps one tenant apart from another', async () => {
    const { source, reader } = setup();
    source.seed('t1', { certificateName: 'Name of t1' });
    expect((await reader.read('t2')).certificateName).toBe('Safety Ready certificate');
  });

  it('gives plain text only: a value that is not text, empty, or too long is ignored for the default; markup is kept as text (it is made safe where it is printed)', async () => {
    const { source, reader } = setup();
    source.seedRaw('t1', { certificateName: 42, wording: '', logo: { a: 1 }, designRef: 'x'.repeat(500), issuer: '<b>Hero</b>' });
    const d = await reader.read('t1');
    expect([d.certificateName, d.wording, d.logo, d.designRef]).toEqual([DEFAULT_CERTIFICATE_DESIGN.certificateName, DEFAULT_CERTIFICATE_DESIGN.wording, DEFAULT_CERTIFICATE_DESIGN.logo, DEFAULT_CERTIFICATE_DESIGN.designRef]);
    expect(d.issuer).toBe('<b>Hero</b>');
  });

  it('refuses a missing tenant and lets a failure of the settings door through', async () => {
    const { source, reader } = setup();
    await expect(reader.read('')).rejects.toThrow(/tenant/);
    source.failNext(new Error('settings down'));
    await expect(reader.read('t1')).rejects.toThrow('settings down');
  });
});
