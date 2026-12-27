/**
 * @file    certificate-render.processor.spec.ts
 * @module  BackgroundWorker
 * @story   US-CUS07-011
 * @subtask ST-CUS07-011-BE-01
 * @tc      TC-CUS07-011-J01, J02, P01, P02, S01, S02, E01, E02 (processor level), TC-CUS07-017-S04 (second tap)
 * @ac      AC-US-CUS07-011-01 to 05, AC-SEC-CUS-17-03, AC-SEC-CUS-17-04, AC-SEC-CUS-07-X-07
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the job reads the render message, makes the certificate PDF and the share image once each, stores them with a checksum and marks them ready; a file that is
 * already ready is not made again (a repeated or double message makes no second file); a failing step is tried again with a growing wait, and after the set number of tries the
 * file is marked failed and an alarm is raised with the kind and tenant only; an unknown certificate makes nothing.
 */
import { describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { PlainDataReader } from '@libs/core';
import { CertificateRenderProcessor } from './certificate-render.processor.js';
import { CertificateRenderer, CertificateDesignReader, CheckLinkService, StubPdfRender, InMemoryTenantDesign, InMemoryCertificateRepository, InMemoryCertificateFileRepository } from '@libs/certificates';

const cert = {
  id: 'cert-1', tenant_id: 't1', customer_id: 'c1', attempt_id: 'a1', serial: 'SR-2027-000001', signed_code: '1.' + 'a'.repeat(64), status: 'issued' as const,
  issued_on: '2027-03-01', holder_name: 'Asha Rao', dealer_name: null, certificate_name: 'Safety Ready certificate', issuer: 'Hero', design_ref: 'default', language: 'en',
};

const make = async (o: { attempts?: number; render?: StubPdfRender } = {}) => {
  const certificates = new InMemoryCertificateRepository();
  const files = new InMemoryCertificateFileRepository();
  const render = o.render ?? new StubPdfRender();
  const stored: { caller: unknown; file: { name: unknown; bytes: unknown } }[] = [];
  const events: { kind: string; detail?: unknown }[] = [];
  const sleeps: number[] = [];
  await certificates.insert('t1', cert);
  await files.insertPending('t1', { id: 'f1', certificate_id: 'cert-1', kind: 'pdf' });
  await files.insertPending('t1', { id: 'f2', certificate_id: 'cert-1', kind: 'share_image' });
  const p = new CertificateRenderProcessor({
    reader: new PlainDataReader(), certificates, files, design: new CertificateDesignReader(new InMemoryTenantDesign()),
    renderer: new CertificateRenderer(render, new CheckLinkService(), 'https://lms.example.com'),
    store: { async put(caller, file) { stored.push({ caller, file }); return { id: `ref-${stored.length}` }; } },
    checksum: { compute: (b: Uint8Array) => createHash('sha256').update(b).digest('hex') },
    events: { emit: (kind: string, detail?: unknown) => { events.push({ kind, detail }); } },
    settings: { renderAttempts: o.attempts ?? 3 }, sleep: async (ms: number) => { sleeps.push(ms); },
  });
  return { p, files, render, stored, events, sleeps, certificates };
};
const msg = (id = 'cert-1') => ({ tenantId: 't1', body: JSON.stringify({ certificateId: id }) });

describe('CertificateRenderProcessor.handle', () => {
  it('makes both files, stores them for the tenant and marks them ready with the checksum (TC-CUS07-011-J01, J02)', async () => {
    const { p, files, stored } = await make();
    expect(await p.handle(msg())).toEqual({ pdf: 'ready', share_image: 'ready' });
    const pdf = await files.find('t1', 'cert-1', 'pdf');
    expect(pdf).toMatchObject({ state: 'ready', file_ref: 'ref-1' });
    expect(pdf?.checksum).toMatch(/^[0-9a-f]{64}$/);
    expect(stored).toHaveLength(2);
    expect(stored[0]!.caller).toMatchObject({ tenantId: 't1' });
  });

  it('makes nothing a second time when the files are ready, even if the message comes twice (TC-CUS07-011-P01, TC-CUS07-017-S04)', async () => {
    const { p, render, stored } = await make();
    await p.handle(msg());
    expect(await p.handle(msg())).toEqual({ pdf: 'skipped', share_image: 'skipped' });
    await Promise.all([p.handle(msg()), p.handle(msg())]);
    expect(render.calls).toHaveLength(2);
    expect(stored).toHaveLength(2);
  });

  it('tries a failing step again with a growing wait and then succeeds (TC-CUS07-011-P02, E01)', async () => {
    const { p, render, sleeps, files } = await make();
    render.failNext(new Error('tool down'));
    expect(await p.handle(msg())).toEqual({ pdf: 'ready', share_image: 'ready' });
    expect(sleeps).toHaveLength(1);
    expect((await files.find('t1', 'cert-1', 'pdf'))?.state).toBe('ready');
  });

  it('marks the file failed after the set number of tries and raises an alarm with kind and tenant only (TC-CUS07-011-S02, E02)', async () => {
    const always = new StubPdfRender();
    always.render = async () => { throw new Error('secret detail 9876543210'); };
    const { p, files, events, sleeps } = await make({ attempts: 2, render: always });
    expect(await p.handle(msg())).toEqual({ pdf: 'failed', share_image: 'failed' });
    const f = await files.find('t1', 'cert-1', 'pdf');
    expect(f?.state).toBe('failed');
    expect(f?.attempts).toBe(2);
    expect(sleeps.length).toBe(2);
    expect(events[0]).toEqual({ kind: 'certificate_render_failed', detail: { tenant: 't1' } });
    expect(JSON.stringify(events)).not.toMatch(/secret|9876543210/);
  });

  it('makes nothing for an unknown certificate or a certificate of another tenant (TC-CUS07-011-S01)', async () => {
    const { p, render } = await make();
    expect(await p.handle(msg('nope'))).toEqual({ pdf: 'missing', share_image: 'missing' });
    expect(await p.handle({ tenantId: 't2', body: JSON.stringify({ certificateId: 'cert-1' }) })).toEqual({ pdf: 'missing', share_image: 'missing' });
    expect(render.calls).toHaveLength(0);
  });

  it('refuses a message body that is not plain data of the schema', async () => {
    const { p } = await make();
    await expect(p.handle({ tenantId: 't1', body: '{"certificateId":"c1","x":1}' })).rejects.toThrow();
    await expect(p.handle({ tenantId: '', body: '{"certificateId":"c1"}' })).rejects.toThrow();
  });
});
