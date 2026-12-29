/**
 * @file    connection.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: the product opens a real connection as the application role; its transaction helper binds the tenant
 * for one transaction only, so nothing stays on a pooled connection, and a failed action leaves no row behind.
 */
import { randomUUID } from 'node:crypto';
import { createWorld, type World } from './db.world.js';
import { migrate, productDatabase } from './fix.world.js';
import { rows } from './tables.world.js';

const lib = '../../libs/database/src/index.js';
const TENANT = "select current_setting('app.tenant_id', true) as tenant, pg_backend_pid() as pid";

describe('DEF-PLT-002 the connection of the product (OWASP A01, A05)', () => {
  let world: World;
  let db: any;
  let tx: any;
  let context: any;
  const tenantA = randomUUID();
  const inTenant = <T>(tenantId: string, work: () => Promise<T>): Promise<T> => context.run({ tenantId }, work);
  const sessions = async (trx?: any): Promise<number> => Number((await (trx ?? db).raw('select count(*) as n from session')).rows[0].n);
  const insert = (trx: any) => trx('session').insert({ ...rows(tenantA).find(([table]) => table === 'session')![1], id: randomUUID(), refresh_hash: randomUUID().replaceAll('-', '').repeat(2) });

  beforeAll(async () => {
    world = await createWorld();
    await migrate(world.connection('owner'));
    const product = await import(/* @vite-ignore */ lib);
    db = product.createDatabase(world.connection('app'), { min: 0, max: 1 });
    context = new product.TenantContext();
    tx = new product.TransactionHelper(new product.KnexTransactionRunner(db), new product.RlsSession(context));
  });
  afterAll(async () => {
    await db?.destroy();
    await world?.remove();
  });

  it('connects as the application role, which is not a superuser and cannot bypass row-level security', async () => {
    await productDatabase(world.connection('app')).then(async (one) => {
      const { rows: found } = await one.raw('select current_user as name, rolsuper, rolbypassrls from pg_roles where rolname = current_user');
      expect(found[0]).toEqual({ name: 'dealer_app', rolsuper: false, rolbypassrls: false });
      await one.destroy();
    });
  });

  it('binds the tenant inside the transaction and leaves nothing on the pooled connection', async () => {
    const inside: any = await inTenant(tenantA, () => tx.run(async (trx: any) => (await trx.raw(TENANT)).rows[0]));
    const after = (await db.raw(TENANT)).rows[0];
    expect(inside.tenant).toBe(tenantA);
    expect(after.pid).toBe(inside.pid);
    expect(after.tenant ?? '').toBe('');
  });

  it('a row written in a transaction is seen by its tenant and by nobody without one', async () => {
    await inTenant(tenantA, () => tx.run((trx: any) => insert(trx)));
    expect(await inTenant(tenantA, () => tx.run((trx: any) => sessions(trx)))).toBe(1);
    expect(await inTenant(randomUUID(), () => tx.run((trx: any) => sessions(trx)))).toBe(0);
    expect(await sessions()).toBe(0);
  });

  it('a failed action leaves no row', async () => {
    const before = await inTenant(tenantA, () => tx.run((trx: any) => sessions(trx)));
    await expect(inTenant(tenantA, () => tx.run(async (trx: any) => {
      await insert(trx);
      throw new Error('synthetic failure');
    }))).rejects.toThrow();
    expect(await inTenant(tenantA, () => tx.run((trx: any) => sessions(trx)))).toBe(before);
  });

  it('the handle of a transaction runs a statement with $ bindings too (OutboxWriter needs it)', async () => {
    const found = await inTenant(tenantA, () => tx.run(async (trx: any) => (await trx.query("select $1::int as n, current_setting('app.tenant_id', true) as tenant", [7])).rows[0]));
    expect(found).toEqual({ n: 7, tenant: tenantA });
  });

  describe('TenantDatabase, the one place a repository gets its transaction (condition of proposal C)', () => {
    let tenants: any;
    beforeAll(async () => {
      const product = await import(/* @vite-ignore */ lib);
      tenants = new product.TenantDatabase(db, new product.RlsSession(context));
    });

    it('opens a short transaction bound to the tenant of the context, and commits it', async () => {
      const seen: any = await inTenant(tenantA, () => tenants.run(async (trx: any) => (await trx.raw(TENANT)).rows[0]));
      expect(seen.tenant).toBe(tenantA);
      expect((await db.raw(TENANT)).rows[0].tenant ?? '').toBe('');
    });

    it('joins the transaction that is open, so both roll back together', async () => {
      const before = await inTenant(tenantA, () => tx.run((trx: any) => sessions(trx)));
      await expect(inTenant(tenantA, () => tx.run(async (outer: any) => {
        const inner: any = await tenants.run(async (trx: any) => {
          await insert(trx);
          return trx;
        });
        expect(inner).toBe(outer);
        throw new Error('synthetic failure');
      }))).rejects.toThrow();
      expect(await inTenant(tenantA, () => tx.run((trx: any) => sessions(trx)))).toBe(before);
    });

    it('raises when there is no tenant in context, and runs nothing', async () => {
      const work = vi.fn();
      await expect(tenants.run(work)).rejects.toMatchObject({ code: 'CONTEXT_MISSING' });
      expect(work).not.toHaveBeenCalled();
    });

    it('lets a database error reach the caller unchanged', async () => {
      await expect(inTenant(tenantA, () => tenants.run((trx: any) => trx.raw('select * from no_such_table')))).rejects.toMatchObject({ code: '42P01' });
    });
  });
});
