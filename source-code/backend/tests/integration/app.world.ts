/**
 * @file    app.world.ts
 * @module  Integration tests
 * @story   DEF-PLT-001
 * @since   2026-12-29
 *
 * In plain words: starts an application of the back end as its own process, with the settings of a local run, and stops
 * it again. All values are synthetic; database passwords come from the same place as every integration test.
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import type { World } from './db.world.js';

export const APPS = ['admin-api', 'background-worker', 'control-panel', 'customer-api', 'file-services', 'scheduler-job', 'voice-gateway'] as const;
export type AppName = (typeof APPS)[number];

const START = fileURLToPath(new URL('../../scripts/start-app.mjs', import.meta.url));

// the security numbers and limits of a developer machine; the settings below them are the test's own
const EXAMPLE = Object.fromEntries(
  readFileSync(new URL('../../config/settings.example.env', import.meta.url), 'utf8')
    .split(/\r?\n/)
    .filter((line) => /^[A-Z_0-9]+=/.test(line))
    .map((line) => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1)]),
);

export const LOCAL = {
  LOCAL_TENANT_ID: '3f2b8c1e-9d4a-4c7b-8a21-5e6f7a8b9c0d',
  LOCAL_DEALER_ID: '4f2b8c1e-9d4a-4c7b-8a21-5e6f7a8b9c0d',
  LOCAL_DEALER_TOKEN: 'local-dealer-token-synthetic',
  LOCAL_SMS_FILE: 'dist/sms-synthetic.log',
  LOCAL_KEY_SEED: 'synthetic-seed-of-the-integration-tests',
};

export interface RunningApp {
  readonly url: string;
  stop(): Promise<void>;
}

const freePort = (): Promise<number> =>
  new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address() as { port: number };
      server.close(() => resolve(port));
    });
  });

export function localSettings(world: World, port: number, extra: Record<string, string> = {}): Record<string, string> {
  const app = world.connection('app');
  return {
    ...EXAMPLE,
    ...LOCAL,
    APP_ENV: 'local',
    PORT: String(port),
    DB_HOST: app.host,
    DB_PORT: String(app.port),
    DB_NAME: app.database,
    DB_APP_PASSWORD: app.password,
    DB_JOBS_PASSWORD: world.connection('jobs').password,
    DB_OWNER_PASSWORD: world.connection('owner').password,
    DATABASE_URL: `postgresql://${app.host}:${app.port}/${app.database}`,
    CACHE_URL: process.env.CACHE_URL || 'redis://127.0.0.1:56379',
    PUBLIC_BASE_URL: `http://127.0.0.1:${port}`,
    DOCS_ENABLED: 'false',
    DEBUG_ENABLED: 'false',
    ...extra,
  };
}

/** Starts the application and waits until it says it is alive. A process that ends, or never answers, is a failure with its last output. */
export async function startApp(name: AppName, world: World, extra: Record<string, string> = {}): Promise<RunningApp> {
  if (!existsSync(START)) throw new Error(`${name} cannot start: there is no scripts/start-app.mjs (DEF-PLT-001)`);
  const port = await freePort();
  const child: ChildProcess = spawn(process.execPath, [START, name], { env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, ...localSettings(world, port, extra) }, stdio: ['ignore', 'pipe', 'pipe'] });
  let output = '';
  child.stdout!.on('data', (d) => (output += d));
  child.stderr!.on('data', (d) => (output += d));
  const stop = (): Promise<void> =>
    new Promise((resolve) => {
      if (child.exitCode !== null || child.signalCode !== null) return resolve();
      child.once('exit', () => resolve());
      child.kill();
    });
  const url = `http://127.0.0.1:${port}`;
  const end = Date.now() + 30_000;
  while (Date.now() < end && child.exitCode === null) {
    const up = await fetch(`${url}/health/live`).then((r) => r.ok, () => false);
    if (up) return { url, stop };
    await new Promise((r) => setTimeout(r, 200));
  }
  await stop();
  throw new Error(`${name} did not start: ${output.slice(-1500)}`);
}
