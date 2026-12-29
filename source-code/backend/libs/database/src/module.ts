/**
 * @file    module.ts
 * @module  Database
 *
 * @description
 * Nest module of the database library. In plain words: an app gives it the connection settings (from config/); it provides
 * one connection and the transaction helper, and closes the pool when the app stops.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 * @fix     DEF-PLT-002
 *
 * @status  built
 */

import { Inject, Module } from '@nestjs/common';
import type { DynamicModule, OnModuleDestroy } from '@nestjs/common';
import type { Knex } from 'knex';
import { createDatabase } from './services/database.factory.js';
import { KnexTransactionRunner } from './services/knex-transaction-runner.service.js';
import { RlsSession } from './services/rls-session.service.js';
import { TransactionHelper } from './services/transaction-helper.service.js';
import { TenantContext } from './tenant-context.js';

/** Injection token of the Knex instance. */
export const DATABASE_CONNECTION = Symbol('DATABASE_CONNECTION');

export interface DatabaseModuleSettings {
  readonly connection: Knex.PgConnectionConfig;
  readonly pool: Knex.PoolConfig;
}

@Module({})
export class DatabaseModule implements OnModuleDestroy {
  constructor(@Inject(DATABASE_CONNECTION) private readonly database: Knex) {}

  static register(settings: () => DatabaseModuleSettings): DynamicModule {
    return {
      module: DatabaseModule,
      global: true,
      providers: [
        { provide: DATABASE_CONNECTION, useFactory: (): Knex => { const s = settings(); return createDatabase(s.connection, s.pool); } },
        { provide: TransactionHelper, inject: [DATABASE_CONNECTION], useFactory: (db: Knex): TransactionHelper => new TransactionHelper(new KnexTransactionRunner(db), new RlsSession(new TenantContext())) },
      ],
      exports: [DATABASE_CONNECTION, TransactionHelper],
    };
  }

  async onModuleDestroy(): Promise<void> {
    await this.database.destroy();
  }
}
