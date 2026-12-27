/**
 * @file    contract.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the certificate file repository contract, run against the in-memory stand-in with two tenants: one file for each certificate and kind (a second pending
 * insert gives the first), a file made ready once with its reference and checksum, a failed file that can be made ready again, and never a row of another tenant.
 */
import { describe, expect, it } from 'vitest';
import { CertificateFileRepository } from './contract.js';
import { InMemoryCertificateFileRepository } from './in-memory.fakes.js';

const pending = (over: Record<string, unknown> = {}) => ({ id: 'f1', certificate_id: 'c1', kind: 'pdf', ...over }) as never;

describe('CertificateFileRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryCertificateFileRepository()).toBeInstanceOf(CertificateFileRepository);
  });

  it('insertPending makes a pending file with no reference and no checksum; find reads it', async () => {
    const repo = new InMemoryCertificateFileRepository();
    const f = await repo.insertPending('t1', pending());
    expect([f.state, f.file_ref, f.checksum, f.attempts]).toEqual(['pending', null, null, 0]);
    expect((await repo.find('t1', 'c1', 'pdf'))?.id).toBe('f1');
    expect(await repo.find('t1', 'c1', 'share_image')).toBeUndefined();
  });

  it('allows one file for each certificate and kind: a second insertPending gives the first and makes no second', async () => {
    const repo = new InMemoryCertificateFileRepository();
    await repo.insertPending('t1', pending());
    const again = await repo.insertPending('t1', pending({ id: 'f9' }));
    expect(again.id).toBe('f1');
    await repo.insertPending('t1', pending({ id: 'f2', kind: 'share_image' }));
    expect(repo.count('t1')).toBe(2);
  });

  it('markReady stores the reference and checksum once and says how many rows changed; the second caller gets 0', async () => {
    const repo = new InMemoryCertificateFileRepository();
    await repo.insertPending('t1', pending());
    expect(await repo.markReady('t1', 'c1', 'pdf', { fileRef: 'files/1', checksum: 'ab12' })).toBe(1);
    expect(await repo.markReady('t1', 'c1', 'pdf', { fileRef: 'files/2', checksum: 'cd34' })).toBe(0);
    const f = await repo.find('t1', 'c1', 'pdf');
    expect([f?.state, f?.file_ref, f?.checksum]).toEqual(['ready', 'files/1', 'ab12']);
  });

  it('markFailed records the attempts and the failed state, and a failed file can still be made ready; a ready file is never failed', async () => {
    const repo = new InMemoryCertificateFileRepository();
    await repo.insertPending('t1', pending());
    expect(await repo.markFailed('t1', 'c1', 'pdf', 3)).toBe(1);
    expect((await repo.find('t1', 'c1', 'pdf'))?.state).toBe('failed');
    expect((await repo.find('t1', 'c1', 'pdf'))?.attempts).toBe(3);
    expect(await repo.markReady('t1', 'c1', 'pdf', { fileRef: 'files/1', checksum: 'ab12' })).toBe(1);
    expect(await repo.markFailed('t1', 'c1', 'pdf', 4)).toBe(0);
    expect((await repo.find('t1', 'c1', 'pdf'))?.state).toBe('ready');
  });

  it('never shows or changes a row of another tenant', async () => {
    const repo = new InMemoryCertificateFileRepository();
    await repo.insertPending('t1', pending());
    expect(await repo.find('t2', 'c1', 'pdf')).toBeUndefined();
    expect(await repo.markReady('t2', 'c1', 'pdf', { fileRef: 'x', checksum: 'y' })).toBe(0);
    expect(await repo.markFailed('t2', 'c1', 'pdf', 1)).toBe(0);
    expect((await repo.find('t1', 'c1', 'pdf'))?.state).toBe('pending');
    await repo.insertPending('t2', pending({ id: 'g1' }));
    expect((await repo.find('t2', 'c1', 'pdf'))?.id).toBe('g1');
  });

  it('gives copies and refuses a bad kind, a missing tenant, an empty reference and a bad attempts count', async () => {
    const repo = new InMemoryCertificateFileRepository();
    const f = await repo.insertPending('t1', pending());
    (f as { state: string }).state = 'ready';
    expect((await repo.find('t1', 'c1', 'pdf'))?.state).toBe('pending');
    await expect(repo.insertPending('t1', pending({ kind: 'zip' }))).rejects.toThrow(/kind/);
    await expect(repo.find('', 'c1', 'pdf')).rejects.toThrow(/tenant/);
    await expect(repo.markReady('t1', 'c1', 'pdf', { fileRef: '', checksum: 'x' })).rejects.toThrow(/fileRef/);
    await expect(repo.markReady('t1', 'c1', 'pdf', { fileRef: 'x', checksum: '' })).rejects.toThrow(/checksum/);
    await expect(repo.markFailed('t1', 'c1', 'pdf', -1)).rejects.toThrow(/attempts/);
  });
});
