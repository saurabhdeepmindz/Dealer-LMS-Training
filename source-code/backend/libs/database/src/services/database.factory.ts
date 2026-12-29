/**
 * @file    database.factory.ts
 * @module  Database
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/database.factory.ts
 * @fix     DEF-PLT-002
 *
 * In plain words: opens the connection of the product (ObjectionJS and Knex on node-postgres). Settings come from
 * config/database.ts only. Nothing connects until the first statement.
 */
import knex, { type Knex } from 'knex';

export function createDatabase(connection: Knex.PgConnectionConfig, pool: Knex.PoolConfig = { min: 0, max: 10 }): Knex {
  return knex({ client: 'pg', connection, pool });
}
