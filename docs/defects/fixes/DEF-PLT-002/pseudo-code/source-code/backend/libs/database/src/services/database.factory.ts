// @fix DEF-PLT-002 (proposal A) · pseudo-code
// source-code/backend/libs/database/src/services/database.factory.ts
//
// createDatabase(connection, pool) RETURN knex({ client: pg, connection, pool })
// The only place that opens a connection.

// ---- marked code, as tried in a throwaway worktree (not on main) ----
// @fix DEF-PLT-002
import knex, { type Knex } from 'knex';

/** The connection of the product: ObjectionJS and Knex on node-postgres. Settings come from config/database.ts only. */
export function createDatabase(connection: Knex.PgConnectionConfig, pool: Knex.PoolConfig = { min: 0, max: 10 }): Knex {
  return knex({ client: 'pg', connection, pool });
}
