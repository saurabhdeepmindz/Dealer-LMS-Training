/**
 * @file    module.spec.ts
 * @module  Database
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: the app gives the database module its connection settings; the module provides one connection and the
 * transaction helper, and closes the pool when the app stops. No database is needed: nothing connects until a statement.
 */
import { Test } from '@nestjs/testing';
import { DATABASE_CONNECTION, DatabaseModule } from './module.js';
import { TransactionHelper } from './services/transaction-helper.service.js';

const settings = { connection: { host: '127.0.0.1', port: 1, database: 'none', user: 'synthetic', password: 'synthetic', ssl: false as const }, pool: { min: 0, max: 1 } };

describe('DatabaseModule.register (DEF-PLT-002)', () => {
  it('provides the connection and the transaction helper, and closes the pool with the app', async () => {
    const app = await Test.createTestingModule({ imports: [DatabaseModule.register(() => settings)] }).compile();
    const db = app.get(DATABASE_CONNECTION);
    expect(db.client.config.connection).toMatchObject({ host: '127.0.0.1', port: 1, database: 'none', user: 'synthetic' });
    expect(app.get(TransactionHelper)).toBeInstanceOf(TransactionHelper);
    const destroy = vi.spyOn(db, 'destroy');
    await app.close();
    expect(destroy).toHaveBeenCalledTimes(1);
  });
});
