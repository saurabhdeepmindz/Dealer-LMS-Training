/**
 * @file    repo.world.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: what a repository spec needs on a real PostgreSQL: its own migrated database, the shared place that
 * binds the tenant, the statements the repository sent (so a spec can still check them), and a separate connection that
 * reads back what was stored.
 */
import { RlsSession } from '../../libs/database/src/services/rls-session.service.js';
import { TransactionHelper } from '../../libs/database/src/services/transaction-helper.service.js';
import { KnexTransactionRunner } from '../../libs/database/src/services/knex-transaction-runner.service.js';
import { TenantDatabase } from '../../libs/database/src/services/tenant-database.service.js';
import { createDatabase } from '../../libs/database/src/services/database.factory.js';
import { TenantContext } from '../../libs/database/src/tenant-context.js';
import { createWorld, type World } from './db.world.js';
import { migrate } from './fix.world.js';

export interface Sent {
  /** The statement in lower case, without quotes, every binding written as `?`. */
  readonly sql: string;
  readonly bindings: readonly unknown[];
}

export interface RepoWorld {
  readonly tenants: TenantDatabase;
  readonly tx: TransactionHelper;
  readonly context: TenantContext;
  readonly app: any;
  readonly jobs: any;
  readonly seen: Sent[];
  as<T>(tenantId: string, work: () => Promise<T>): Promise<T>;
  /** The rows a statement gives when read on a separate connection bound to the tenant. `?` bindings. */
  read(tenantId: string, sql: string, bindings?: readonly unknown[]): Promise<any[]>;
  /** A statement as the owner of the tables (test set-up such as a trigger). */
  owner(sql: string): Promise<void>;
  /** A connection that nothing answers, to see a database failure reach the caller. */
  dead(): { tenants: TenantDatabase; jobs: any };
}

const PLUMBING = /set_config|^(begin|commit|rollback|savepoint|release)/i;
const plain = (sql: string): string => sql.replace(/"/g, '').replace(/\$\d+/g, '?').toLowerCase();

export function useRepoWorld(): RepoWorld {
  let world: World;
  let probe: any;
  let ownerDb: any;
  const deads: any[] = [];
  const context = new TenantContext();
  const rls = new RlsSession(context);
  const seen: Sent[] = [];
  const state = { context, seen } as any;
  const record = (query: any) => {
    if (!PLUMBING.test(query.sql)) seen.push({ sql: plain(query.sql), bindings: query.bindings ?? [] });
  };

  beforeAll(async () => {
    world = await createWorld();
    await migrate(world.connection('owner'));
    state.app = createDatabase(world.connection('app'), { min: 0, max: 4 }).on('query', record);
    state.jobs = createDatabase(world.connection('jobs'), { min: 0, max: 2 }).on('query', record);
    probe = createDatabase(world.connection('app'), { min: 0, max: 2 });
    ownerDb = createDatabase(world.connection('owner'), { min: 0, max: 1 });
    state.tenants = new TenantDatabase(state.app, rls);
    state.tx = new TransactionHelper(new KnexTransactionRunner(state.app), rls);
  });
  beforeEach(() => void (seen.length = 0));
  afterAll(async () => {
    await Promise.all([state.app, state.jobs, probe, ownerDb, ...deads].map((db) => db?.destroy()));
    await world?.remove();
  });

  state.as = <T>(tenantId: string, work: () => Promise<T>): Promise<T> => context.run({ tenantId }, work);
  state.read = (tenantId: string, sql: string, bindings: readonly unknown[] = []) =>
    probe.transaction(async (trx: any) => {
      await trx.raw("select set_config('app.tenant_id', ?, true)", [tenantId]);
      return (await trx.raw(sql, bindings)).rows;
    });
  state.owner = async (sql: string) => void (await ownerDb.raw(sql));
  state.dead = () => {
    const db = createDatabase({ host: '127.0.0.1', port: 1, database: 'none', user: 'none', password: 'none' }, { min: 0, max: 1 });
    deads.push(db);
    return { tenants: new TenantDatabase(db, rls), jobs: db };
  };
  return state as RepoWorld;
}
