/**
 * @file    database.int.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-06
 * @tc      TC-CUS07-001-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository sends every value as a binding, puts the tenant filter first in every query, takes an advisory lock for the customer, inserts a
 * certificate once (a unique violation is a duplicate), revokes with one conditional update and never writes the serial or the signed code in an update. Tested as SQL text with
 * a recording runner (no database here; the run on a real test database is not done).
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { withParents } from '../../../../../tests/integration/parents.world.js';
import { CertificateRepository, DuplicateCertificateError } from './contract.js';
import { DatabaseCertificateRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseCertificateRepository(world.tenants));
const certificate = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, customer_id: id(), attempt_id: id(), serial: `SR-2027-${id()}`, signed_code: `sig.${id()}`, status: 'issued', issued_on: '2027-01-05T10:00:00.000Z', holder_name: 'Asha K', dealer_name: null, certificate_name: 'Safety Ready certificate', issuer: 'Issuer', design_ref: 'default', language: 'en', ...over }) as never as any;
const given = async (over: Record<string, unknown> = {}) => {
  const tenant = id();
  const made = certificate(tenant, over);
  await world.as(tenant, () => repo().insert(tenant, made));
  world.seen.length = 0;
  return { tenant, made };
};

describe('DatabaseCertificateRepository', () => {
  it('is a CertificateRepository', () => {
    expect(repo()).toBeInstanceOf(CertificateRepository);
  });

  it('lockForCustomer takes one advisory lock for the tenant and customer, as one binding', async () => {
    const tenant = id();
    const customer = id();
    const locks = await world.as(tenant, () => world.tx.run(async (trx: any) => {
      await repo().lockForCustomer(tenant, customer);
      return (await trx.raw("select count(*)::int as n from pg_locks where locktype = 'advisory' and pid = pg_backend_pid()")).rows[0].n;
    }));
    expect(locks).toBe(1);
    expect(world.seen[0]!.sql).toBe('select pg_advisory_xact_lock(hashtextextended(?, 0))');
    expect(world.seen[0]!.bindings).toEqual([`${tenant}:${customer}`]);
  });

  it('the reads filter by tenant first, bind every value and give the date as text', async () => {
    const { tenant, made } = await given();
    await world.as(tenant, async () => {
      expect((await repo().findCurrent(tenant, made.customer_id))?.issued_on).toBe('2027-01-05T10:00:00.000Z');
      expect((await repo().findOwned(tenant, made.customer_id, made.id))?.id).toBe(made.id);
      expect((await repo().findBySerial(tenant, made.serial))?.id).toBe(made.id);
      expect((await repo().findForRender(tenant, made.id))?.id).toBe(made.id);
    });
    expect(world.seen.map((c) => c.sql.replace(/^select .* from certificate /, ''))).toEqual([
      'where tenant_id = ? and customer_id = ?',
      'where tenant_id = ? and customer_id = ? and id = ?',
      'where tenant_id = ? and serial = ?',
      'where tenant_id = ? and id = ?',
    ]);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id]);
    await expect(world.as(tenant, () => repo().findCurrent(tenant, "u1'; drop table certificate;--"))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[4]!.sql).not.toContain('drop table');
  });

  it('a read that finds nothing gives nothing', async () => {
    const tenant = id();
    expect(await world.as(tenant, () => repo().findCurrent(tenant, id()))).toBeUndefined();
  });

  it('insert is one insert with fourteen bindings; a row for another tenant is refused; a unique violation is a duplicate', async () => {
    const tenant = id();
    const made = certificate(tenant);
    const out = await world.as(tenant, () => repo().insert(tenant, made));
    expect(out.serial).toBe(made.serial);
    expect(world.seen[0]!.sql).toMatch(/^insert into certificate .* returning/);
    expect(world.seen[0]!.bindings).toHaveLength(14);
    await expect(world.as(tenant, () => repo().insert(id(), made))).rejects.toThrow(/another tenant/);
    const again = certificate(tenant, { customer_id: made.customer_id });
    await expect(world.as(tenant, () => repo().insert(tenant, again))).rejects.toBeInstanceOf(DuplicateCertificateError);
    // CertificateIssueService reads the winner inside the same transaction: the refusal must leave it usable.
    await world.as(tenant, () => world.tx.run(async () => {
      await expect(repo().insert(tenant, again)).rejects.toBeInstanceOf(DuplicateCertificateError);
      expect((await repo().findCurrent(tenant, made.customer_id))?.id).toBe(made.id);
    }));
    const dead = new DatabaseCertificateRepository(world.dead().tenants);
    await expect(world.as(tenant, () => dead.insert(tenant, made))).rejects.toThrow(/ECONNREFUSED/);
  });

  it('listForTenant is tenant first, newest first, with the limit and offset as bindings, with or without a status', async () => {
    const { tenant, made } = await given();
    const newer = certificate(tenant, { issued_on: '2027-02-01T10:00:00.000Z', status: 'revoked' });
    await world.as(tenant, () => repo().insert(tenant, newer));
    world.seen.length = 0;
    await world.as(tenant, async () => {
      expect((await repo().listForTenant(tenant, { limit: 20, offset: 0 })).map((c) => c.id)).toEqual([newer.id, made.id]);
      expect((await repo().listForTenant(tenant, { limit: 20, offset: 1 })).map((c) => c.id)).toEqual([made.id]);
      expect((await repo().listForTenant(tenant, { limit: 20, offset: 0, status: 'revoked' })).map((c) => c.id)).toEqual([newer.id]);
    });
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? order by issued_on desc, id( asc)? limit \?( offset \?)?$/);
    expect(world.seen[1]!.sql).toMatch(/where tenant_id = \? order by issued_on desc, id( asc)? limit \? offset \?$/);
    expect(world.seen[1]!.bindings).toEqual([tenant, 20, 1]);
    expect(world.seen[2]!.sql).toMatch(/where tenant_id = \? and status = \? order by issued_on desc, id( asc)? limit \?( offset \?)?$/);
    expect(world.seen[2]!.bindings.slice(0, 3)).toEqual([tenant, 'revoked', 20]);
  });

  it('countByStatus groups the tenant rows by status', async () => {
    const { tenant } = await given();
    await world.as(tenant, async () => {
      for (const status of ['issued', 'revoked']) await repo().insert(tenant, certificate(tenant, { status }));
    });
    world.seen.length = 0;
    expect(await world.as(tenant, () => repo().countByStatus(tenant))).toEqual({ issued: 2, revoked: 1 });
    expect(world.seen[0]!.sql).toMatch(/^select status, count\(\*\) as total from certificate where tenant_id = \? group by status$/);
    expect(await world.as(id(), () => repo().countByStatus(tenant))).toEqual({ issued: 0, revoked: 0 });
  });

  it('markRevoked is one conditional update on the issued status that never touches the serial or the signed code', async () => {
    const { tenant, made } = await given();
    expect(await world.as(tenant, () => repo().markRevoked(tenant, made.id))).toBe(1);
    expect(world.seen[0]!.sql).toMatch(/^update certificate set status = \? where tenant_id = \? and id = \? and status = \?$/);
    expect(world.seen[0]!.sql).not.toMatch(/serial|signed_code/);
    expect(world.seen[0]!.bindings).toEqual(['revoked', tenant, made.id, 'issued']);
    expect(await world.as(tenant, () => repo().markRevoked(tenant, made.id))).toBe(0);
    expect(await world.read(tenant, 'select status, serial from certificate')).toEqual([{ status: 'revoked', serial: made.serial }]);
  });

  it('every query has the tenant as its first filter and no query text is built from input', async () => {
    const { tenant, made } = await given();
    await world.as(tenant, async () => {
      await repo().findCurrent(tenant, made.customer_id);
      await repo().findOwned(tenant, made.customer_id, made.id);
      await repo().findBySerial(tenant, 's');
      await repo().findForRender(tenant, made.id);
      await repo().listForTenant(tenant, { limit: 5, offset: 0 });
      await repo().countByStatus(tenant);
      await repo().markRevoked(tenant, made.id);
    });
    expect(world.seen).toHaveLength(7);
    for (const c of world.seen) { expect(c.sql).toMatch(/where tenant_id = \?/); expect(c.sql).not.toMatch(/\$\{|' \+ /); expect(c.sql).not.toContain(tenant); }
  });
});
