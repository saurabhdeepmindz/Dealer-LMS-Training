#!/usr/bin/env node
// Checks that the developer database answers as the project needs it (DEF-PLT-002, S20.1 task 3):
// PostgreSQL 16; the application role is not a superuser, cannot bypass row-level security and owns no table;
// a row of another tenant is not read, changed or added by it. Needs Docker; reads passwords from .env at the repository root.
'use strict';
const { execFileSync } = require('node:child_process');
const { readFileSync, existsSync } = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..', '..');
const compose = ['compose', '--env-file', path.join(root, '..', '.env'), '-f', path.join(root, 'docker', 'compose.dev.yaml')];

function settings() {
  const file = path.join(root, '..', '.env');
  if (!existsSync(file)) throw new Error('the .env at the repository root is missing: see source-code/.env.example and set the three database passwords');
  return Object.fromEntries(readFileSync(file, 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]));
}

function psql(env, user, passwordKey, database, sql) {
  const args = [...compose, 'exec', '-T', '-e', 'PGPASSWORD', 'postgres', 'psql', '-h', '127.0.0.1', '-U', user, '-d', database, '-v', 'ON_ERROR_STOP=1', '-qtA', '-c', sql];
  return execFileSync('docker', args, { env: { ...process.env, PGPASSWORD: env[passwordKey] }, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
}

function expect(name, ok) {
  console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}`);
  if (!ok) process.exitCode = 1;
}

function main() {
  const env = settings();
  const owner = (sql) => psql(env, 'dealer_owner', 'DB_OWNER_PASSWORD', 'dealer', sql);
  const app = (sql) => psql(env, 'dealer_app', 'DB_APP_PASSWORD', 'dealer', sql);
  expect('PostgreSQL 16', app('SHOW server_version').startsWith('16.'));
  expect('the application role is not a superuser and cannot bypass row-level security', app('SELECT rolsuper::int + rolbypassrls::int + rolcreaterole::int + rolcreatedb::int FROM pg_roles WHERE rolname = current_user') === '0');
  owner(`DROP TABLE IF EXISTS db_check_sample; CREATE TABLE db_check_sample (tenant_id text NOT NULL, word text NOT NULL);
    ALTER TABLE db_check_sample ENABLE ROW LEVEL SECURITY; ALTER TABLE db_check_sample FORCE ROW LEVEL SECURITY;
    CREATE POLICY p ON db_check_sample USING (tenant_id = current_setting('app.tenant_id', true)) WITH CHECK (tenant_id = current_setting('app.tenant_id', true));
    BEGIN; SELECT set_config('app.tenant_id', 't2', true); INSERT INTO db_check_sample VALUES ('t2', 'other'); COMMIT;`);
  try {
    const as = (tenant, sql) => app(`BEGIN; SELECT set_config('app.tenant_id', '${tenant}', true); ${sql}; COMMIT;`).split('\n').slice(1).join('\n');
    expect('a row is read by its own tenant', as('t2', 'SELECT count(*) FROM db_check_sample') === '1');
    expect('another tenant reads no row', as('t1', 'SELECT count(*) FROM db_check_sample') === '0');
    expect('a connection with no tenant reads no row', app('SELECT count(*) FROM db_check_sample') === '0');
    expect('another tenant changes no row', as('t1', "WITH u AS (UPDATE db_check_sample SET word = 'x' RETURNING 1) SELECT count(*) FROM u") === '0');
    let refused = false;
    try { as('t1', "INSERT INTO db_check_sample VALUES ('t2', 'x')"); } catch (e) { refused = /row-level security/.test(String(e.stderr)); }
    expect('another tenant cannot add a row for it', refused);
    expect('the application role owns no table', app("SELECT count(*) FROM pg_tables WHERE tableowner = current_user") === '0');
  } finally {
    owner('DROP TABLE db_check_sample');
  }
}

try {
  main();
} catch (error) {
  console.log(`  FAIL ${String(error.stderr || error.message).trim().split('\n')[0]}`);
  process.exitCode = 1;
}
console.log(`RESULT: ${process.exitCode ? 'FAIL' : 'PASS'}`);
