/**
 * @file    plt01-004-files-and-signatures.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the three security tests of the story "Platform checks every uploaded file, keeps it safe and detects a changed
 * file or a changed signature", run against the built classes: FileChecker and FileStore with the in-memory file storage and a
 * reference index, DownloadPermissionGuard, ChecksumGuard, and DocumentSigner over HmacSigner. Results go to
 * docs/releases/R2/sprints/S04/test-results/security/.
 */
import { describe, expect, it } from 'vitest';
import type { ExecutionContext } from '@nestjs/common';
import { DocumentSigner } from '@libs/certificates';
import { HmacSigner } from '@libs/common';
import { ChecksumGuard, FileChecker, FileRefusedException, FileStore, InMemoryFileStorage } from '@libs/infrastructure';
import type { FileEvent, StoredFileRow } from '@libs/infrastructure';
import { AccessDeniedException, FailClosedRunner } from '@libs/security';
import { DownloadPermissionGuard } from '../../apps/file-services/src/guards/download-permission.guard.js';

const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 0, 2, 0, 0, 0, 2, 8, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
const text = (s: string): Uint8Array => new TextEncoder().encode(s);
const reasonOf = async (run: () => Promise<unknown> | unknown): Promise<string> => {
  try {
    await run();
  } catch (e) {
    return e instanceof FileRefusedException ? e.reason : `other:${String(e)}`;
  }
  return 'accepted';
};

function world() {
  const storage = new InMemoryFileStorage();
  const rows: StoredFileRow[] = [];
  const events: FileEvent[] = [];
  let n = 0;
  const store = new FileStore(
    new FileChecker({ allowed: ['png'], maxBytes: 1000 }),
    new ChecksumGuard(),
    storage,
    { save: async (r) => void rows.push(r), find: async (t, id) => rows.find((r) => r.tenantId === t && r.id === id) ?? null },
    { record: async (e) => void events.push(e) },
    () => `file_${(n += 1)}`,
  );
  return { store, storage, rows, events };
}
const caller = { tenantId: 't1', userId: 'u1' };

describe('US-PLT01-004 security tests', () => {
  /** @tc TC-PLT01-004-S01 @ac AC-US-PLT01-004-01 @owasp AC-SEC-PLT-16
   * Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. */
  it('TC-PLT01-004-S01 a wrong, large, badly named or damaged file is refused; a good one is kept outside the web path and served after a permission check', async () => {
    const { store, storage, rows, events } = world();
    expect(await reasonOf(() => store.put(caller, { name: 'logo.png', bytes: text('<?php system($_GET[1]); ?>') }))).toBe('type');
    expect(await reasonOf(() => store.put(caller, { name: 'logo.png', bytes: new Uint8Array(5000) }))).toBe('size');
    expect(await reasonOf(() => store.put(caller, { name: '../../etc/logo.png', bytes: png }))).toBe('name');
    expect(await reasonOf(() => store.put(caller, { name: 'logo.png', bytes: png.slice(0, 20) }))).toBe('damaged');
    expect(rows).toEqual([]);
    expect(events.map((e) => e.what)).toEqual(['file refused', 'file refused', 'file refused', 'file refused']);

    const saved = await store.put(caller, { name: 'logo.png', bytes: png });
    expect(rows[0]?.storageKey).toBe(`t1/${saved.id}`);
    expect(rows[0]?.storageKey).not.toMatch(/\.png$|^\/|\.\./);
    expect(await storage.get(`t1/${saved.id}`)).toEqual(png);

    const refusals: string[] = [];
    const runner = new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 });
    const guard = (yes: boolean) => new DownloadPermissionGuard({ canDownload: async () => yes }, runner, { recordRefusal: async (e) => void refusals.push(e.what) });
    const ctx = { switchToHttp: () => ({ getRequest: () => ({ caller: { userId: 'u1', tenantId: 't1', unitId: 'unit1' }, params: { id: saved.id } }) }) } as unknown as ExecutionContext;
    await expect(guard(false).canActivate(ctx)).rejects.toBeInstanceOf(AccessDeniedException);
    expect(refusals).toHaveLength(1);
    expect(await guard(true).canActivate(ctx)).toBe(true);
    expect((await store.get(caller, saved.id)).bytes).toEqual(png);
    expect(await reasonOf(() => store.get({ tenantId: 't2', userId: 'u9' }, saved.id))).toBe('missing');
  });

  /** @tc TC-PLT01-004-S02 @ac AC-US-PLT01-004-02 @owasp AC-SEC-PLT-49
   * Given a stored file, when it is read, then its checksum is checked and a changed file is refused. */
  it('TC-PLT01-004-S02 a stored file whose bytes changed is refused on read (409) and the change is recorded', async () => {
    const { store, storage, events } = world();
    const saved = await store.put(caller, { name: 'logo.png', bytes: png });
    expect((await store.get(caller, saved.id)).size).toBe(png.length);
    const changed = Uint8Array.from(png);
    changed[30] = (changed[30] ?? 0) ^ 1;
    storage.tamper(`t1/${saved.id}`, changed);
    let caught: unknown;
    try {
      await store.get(caller, saved.id);
    } catch (e) {
      caught = e;
    }
    expect(caught).toBeInstanceOf(FileRefusedException);
    expect((caught as FileRefusedException).reason).toBe('changed');
    expect((caught as FileRefusedException).status).toBe(409);
    expect(events.at(-1)?.what).toBe('file changed');
    expect(JSON.stringify(events)).not.toContain('logo.png');
  });

  /** @tc TC-PLT01-004-S03 @ac AC-US-PLT01-004-03 @owasp AC-SEC-PLT-51
   * Given a signed document, when it is changed after signing, then the signature check fails. */
  it('TC-PLT01-004-S03 a signed document changed after signing fails the signature check', async () => {
    const signer = new DocumentSigner(new HmacSigner({ getKey: async () => Buffer.alloc(32, 9) }), () => new Date('2026-12-27T10:00:00.000Z'));
    const doc = text('%PDF-1.7 certificate of Asha, score 92 %%EOF');
    const signed = await signer.sign(doc, { tenantId: 't1', documentId: 'cert_1', signerId: 'u_1' });
    expect(await signer.verify(doc, signed)).toBe(true);
    const changed = Uint8Array.from(doc);
    changed[10] = (changed[10] ?? 0) ^ 1;
    expect(await signer.verify(changed, signed)).toBe(false);
    expect(await signer.verify(doc, { ...signed, tenantId: 't2' })).toBe(false);
    expect(await signer.verify(doc, { ...signed, signature: 'f'.repeat(64) })).toBe(false);
  });
});
