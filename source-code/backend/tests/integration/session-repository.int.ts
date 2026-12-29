/**
 * @file    session-repository.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: a session saved through its repository, in a tenant's transaction, is read back from PostgreSQL.
 */
import { randomUUID } from 'node:crypto';
import { createWorld, type World } from './db.world.js';
import { migrate, productDatabase } from './fix.world.js';
import { RlsSession, TenantContext, TransactionHelper } from '../../libs/database/src/index.js';
import { DatabaseSessionRepository } from '../../libs/identity/src/repositories/session/index.js';
import { Session } from '../../libs/identity/src/models/session.model.js';

describe('DEF-PLT-002 one repository against a real database', () => {
  let world: World;
  let db: any;

  beforeAll(async () => {
    world = await createWorld();
  });
  afterAll(async () => {
    await db?.destroy();
    await world?.remove();
  });

  it('a session is inserted and found again by its own tenant, and by no other', async () => {
    await migrate(world.connection('owner'));
    db = await productDatabase(world.connection('app'));
    const lib: any = await import('../../libs/database/src/index.js');
    const scope = new TenantContext();
    const helper = new TransactionHelper(new lib.KnexTransactionRunner(db), new RlsSession(scope));
    const tenantId = randomUUID();
    const session = Session.from({
      id: randomUUID(), tenant_id: tenantId, owner_id: randomUUID(), family_id: randomUUID(), refresh_hash: 'a'.repeat(64),
      status: 'active', issued_at: '2026-12-29T10:00:00.000Z', last_seen_at: '2026-12-29T10:00:00.000Z',
      absolute_expires_at: '2026-12-29T18:00:00.000Z', ended_reason: null,
    } as never);
    const inTenant = <T>(tenant: string, work: (repo: any) => Promise<T>): Promise<T> =>
      scope.run({ tenantId: tenant }, () => helper.run((trx) => work(new DatabaseSessionRepository(new lib.TenantDatabase(db, new RlsSession(scope))))));

    await inTenant(tenantId, (repo) => repo.insert(session));
    const found: any = await inTenant(tenantId, (repo) => repo.findById(tenantId, session.id));
    expect(found).toMatchObject({ id: session.id, owner_id: session.owner_id, status: 'active', issued_at: '2026-12-29T10:00:00.000Z', ended_reason: null });
    expect(await inTenant(randomUUID(), (repo) => repo.findById(tenantId, session.id))).toBeUndefined();
  });
});
