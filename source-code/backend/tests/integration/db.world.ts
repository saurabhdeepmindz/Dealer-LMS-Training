/**
 * @file    db.world.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: makes an empty database for one test file and removes it. The administrator is used only to create
 * and remove it; migrations run as the owner role and every check connects as the application role. Passwords come
 * from the environment or from .env at the repository root (git-ignored), never from this file.
 */
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import pg from 'pg';

export type Role = 'owner' | 'app' | 'jobs';

export interface Connection {
  readonly host: string;
  readonly port: number;
  readonly database: string;
  readonly user: string;
  readonly password: string;
}

export interface World {
  readonly database: string;
  connection(role: Role): Connection;
  client(role: Role): Promise<pg.Client>;
  remove(): Promise<void>;
}

const ENV_FILE = new URL('../../../../.env', import.meta.url);

function setting(name: string, fallback?: string): string {
  const line = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, 'utf8').split(/\r?\n/).find((l) => l.startsWith(`${name}=`)) : undefined;
  const value = process.env[name] || line?.slice(name.length + 1) || fallback;
  if (!value) throw new Error(`Integration tests: set ${name} (see source-code/.env.example)`);
  return value;
}

async function connected(connection: Connection): Promise<pg.Client> {
  const client = new pg.Client(connection);
  await client.connect();
  return client;
}

async function as<T>(connection: Connection, work: (client: pg.Client) => Promise<T>): Promise<T> {
  const client = await connected(connection);
  try {
    return await work(client);
  } finally {
    await client.end();
  }
}

export async function createWorld(): Promise<World> {
  const database = `itest_${randomBytes(6).toString('hex')}`;
  const server = { host: setting('DB_HOST', '127.0.0.1'), port: Number(setting('DB_PORT', '55440')) };
  const admin = { ...server, database: 'dealer', user: 'dealer_admin', password: setting('DB_ADMIN_PASSWORD') };
  const roles: Record<Role, { user: string; password: string }> = {
    owner: { user: 'dealer_owner', password: setting('DB_OWNER_PASSWORD') },
    app: { user: 'dealer_app', password: setting('DB_APP_PASSWORD') },
    jobs: { user: 'dealer_jobs', password: setting('DB_JOBS_PASSWORD') },
  };
  const connection = (role: Role): Connection => ({ ...server, database, ...roles[role] });
  const remove = () => as(admin, async (db) => void (await db.query(`DROP DATABASE IF EXISTS ${database} WITH (FORCE)`)));

  await as(admin, (db) => db.query(`CREATE DATABASE ${database} OWNER dealer_owner`));
  try {
    // The same rights as docker/db-init/01-roles.sh gives in the developer database.
    await as({ ...admin, database }, (db) =>
      db.query(`ALTER SCHEMA public OWNER TO dealer_owner;
        GRANT USAGE ON SCHEMA public TO dealer_app, dealer_jobs;
        ALTER DEFAULT PRIVILEGES FOR ROLE dealer_owner IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO dealer_app;
        ALTER DEFAULT PRIVILEGES FOR ROLE dealer_owner IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO dealer_app`),
    );
  } catch (error) {
    await remove();
    throw error;
  }
  return { database, connection, client: (role) => connected(connection(role)), remove };
}
