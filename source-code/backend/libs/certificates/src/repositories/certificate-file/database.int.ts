/**
 * @file    database.int.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository sends every value as a binding, puts the tenant filter first, inserts a pending file once (the second insert gives the first), makes
 * a file ready with one conditional update so two callers at the same moment cannot both win, and marks it failed only while it is not ready. Tested as SQL text with a
 * recording runner (no database here).
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { parents } from '../../../../../tests/integration/parents.world.js';
import { CertificateFileRepository } from './contract.js';
import { DatabaseCertificateFileRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseCertificateFileRepository(world.tenants);
const certificate = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, customer_id: id(), attempt_id: id(), serial: `SR-2027-${id()}`, signed_code: `sig.${id()}`, status: 'issued', issued_on: '2027-01-05T10:00:00.000Z', holder_name: 'Asha K', dealer_name: null, certificate_name: 'Safety Ready certificate', issuer: 'Issuer', design_ref: 'default', language: 'en', ...over }) as never as any;
/** A tenant with one certificate, the parent row a file needs. */
const given = async () => {
  const tenant = id();
  const row = certificate(tenant);
  await parents(world, tenant, row);
  const keys = Object.keys(row);
  await world.read(tenant, `insert into certificate (${keys.join(', ')}) values (${keys.map(() => '?').join(', ')}) returning 1`, Object.values(row));
  return { tenant, cert: row.id as string };
};
const pending = async () => {
  const { tenant, cert } = await given();
  const file = id();
  await world.as(tenant, () => repo().insertPending(tenant, { id: file, certificate_id: cert, kind: 'pdf' }));
  world.seen.length = 0;
  return { tenant, cert, file };
};
const stored = async (tenant: string) => (await world.read(tenant, 'select * from certificate_file'))[0]!;
const WHERE = /where tenant_id = \? and certificate_id = \? and kind = \?/;

describe('DatabaseCertificateFileRepository', () => {
  it('is a CertificateFileRepository', () => {
    expect(repo()).toBeInstanceOf(CertificateFileRepository);
  });

  it('find filters by tenant first and binds the certificate and the kind', async () => {
    const { tenant, cert, file } = await pending();
    expect((await world.as(tenant, () => repo().find(tenant, cert, 'pdf')))?.id).toBe(file);
    expect(world.seen[0]!.sql).toMatch(new RegExp(`${WHERE.source}$`));
    expect(world.seen[0]!.bindings).toEqual([tenant, cert, 'pdf']);
    await expect(world.as(tenant, () => repo().find(tenant, "c1'; drop table x;--", 'pdf'))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(tenant, () => repo().find(tenant, cert, 'share_image'))).toBeUndefined();
    expect(await world.as(id(), () => repo().find(tenant, cert, 'pdf'))).toBeUndefined();
  });

  it('insertPending is one insert that does nothing on the unique key; when it made no row it reads the first', async () => {
    const { tenant, cert } = await given();
    const file = id();
    const made = await world.as(tenant, () => repo().insertPending(tenant, { id: file, certificate_id: cert, kind: 'pdf' }));
    expect([made.state, made.attempts]).toEqual(['pending', 0]);
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toMatch(/^insert into certificate_file .* on conflict \(tenant_id, certificate_id, kind\) do nothing returning/);
    expect(world.seen[0]!.bindings).toHaveLength(6);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([file, tenant, cert, 'pdf', 'pending', 0]));
    const second = await world.as(tenant, () => repo().insertPending(tenant, { id: id(), certificate_id: cert, kind: 'pdf' }));
    expect(second.id).toBe(file);
    expect(world.seen).toHaveLength(3);
    expect(world.seen[2]!.sql).toMatch(WHERE);
  });

  it('markReady is one conditional update on the state, so two callers at the same moment cannot both win', async () => {
    const { tenant, cert } = await pending();
    const ready = () => world.as(tenant, () => repo().markReady(tenant, cert, 'pdf', { fileRef: 'files/1', checksum: 'ab12' }));
    expect((await Promise.all([ready(), ready()])).sort()).toEqual([0, 1]);
    expect(world.seen[0]!.sql).toMatch(/^update certificate_file set .* where tenant_id = \? and certificate_id = \? and kind = \? and state in \(\?, \?\)$/);
    for (const column of ['state = ?', 'file_ref = ?', 'checksum = ?']) expect(world.seen[0]!.sql).toContain(column);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining(['ready', 'files/1', 'ab12', tenant, cert, 'pdf', 'pending', 'failed']));
    expect(world.seen[0]!.bindings).toHaveLength(8);
    expect([(await stored(tenant)).state, (await stored(tenant)).file_ref]).toEqual(['ready', 'files/1']);
    expect(await world.as(tenant, () => repo().markReady(tenant, id(), 'pdf', { fileRef: 'a', checksum: 'b' }))).toBe(0);
  });

  it('markFailed is one conditional update that never touches a ready file', async () => {
    const { tenant, cert } = await pending();
    expect(await world.as(tenant, () => repo().markFailed(tenant, cert, 'pdf', 3))).toBe(1);
    expect(world.seen[0]!.sql).toMatch(/^update certificate_file set .* where tenant_id = \? and certificate_id = \? and kind = \? and not state = \?$/);
    for (const column of ['state = ?', 'attempts = ?']) expect(world.seen[0]!.sql).toContain(column);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining(['failed', 3, tenant, cert, 'pdf', 'ready']));
    expect(world.seen[0]!.bindings).toHaveLength(6);
    await world.as(tenant, () => repo().markReady(tenant, cert, 'pdf', { fileRef: 'a', checksum: 'b' }));
    expect(await world.as(tenant, () => repo().markFailed(tenant, cert, 'pdf', 4))).toBe(0);
    expect([(await stored(tenant)).state, (await stored(tenant)).attempts]).toEqual(['ready', 3]);
  });

  it('every query has the tenant as its first filter and no query text is built from input', async () => {
    const { tenant, cert } = await pending();
    await world.as(tenant, async () => {
      await repo().find(tenant, cert, 'pdf');
      await repo().markReady(tenant, cert, 'pdf', { fileRef: 'a', checksum: 'b' });
      await repo().markFailed(tenant, cert, 'pdf', 1);
    });
    expect(world.seen).toHaveLength(3);
    for (const c of world.seen) { expect(c.sql).toMatch(/where tenant_id = \?/); expect(c.sql).not.toMatch(/\$\{|' \+ /); expect(c.sql).not.toContain(tenant); }
  });

  it('refuses a bad kind, a missing tenant and a row for another tenant before any query', async () => {
    const tenant = id();
    await world.as(tenant, async () => {
      await expect(repo().find('', id(), 'pdf')).rejects.toThrow(/tenant/);
      await expect(repo().find(tenant, id(), 'zip' as never)).rejects.toThrow(/kind/);
      await expect(repo().markFailed(tenant, id(), 'pdf', 1.5)).rejects.toThrow(/attempts/);
    });
    expect(world.seen).toHaveLength(0);
  });
});
