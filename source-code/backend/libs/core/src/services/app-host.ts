/**
 * @file    app-host.ts
 * @module  Core
 * @fix     DEF-PLT-001
 *
 * In plain words: what every application does to start: apply the secure start-up, add the two health routes and listen.
 * It also opens the database and the cache, and closes them when the application stops.
 */
import { SwaggerModule } from '@nestjs/swagger';
import { Redis } from 'ioredis';
import { readFileSync } from 'node:fs';
import { createDatabase } from '@libs/database';
import { mountHealth } from '@libs/observability';
import { ConfigInvalidException } from '../errors/config-invalid.exception.js';
import { SecureBootstrap } from './secure-bootstrap.service.js';
import type { BootstrapApp, GlobalPieces } from './secure-bootstrap.service.js';

export interface HostedApp extends BootstrapApp {
  getHttpAdapter(): unknown;
  listen(port: number, host: string): Promise<unknown>;
  close(): Promise<unknown>;
}

export interface HostOptions {
  readonly appEnv: string;
  readonly publicBaseUrl: string;
  readonly port: string | undefined;
  readonly maxBodyBytes: number;
  readonly extraOrigins?: string;
  readonly pieces: GlobalPieces;
  readonly resources: AppResources;
  /** @fix DEF-PLT-003: the documentation page over a committed contract file. Shown only when APP_ENV is local. */
  readonly apiDocs?: { readonly enabled: boolean; readonly contractFile: string };
}

export interface AppResources {
  readonly database: ReturnType<typeof createDatabase>;
  readonly cache: Redis;
  ready(): Promise<boolean>;
  close(): Promise<void>;
}

const ORIGIN = /^https?:\/\/[a-z0-9.-]+(:\d{1,5})?$/;

/** The origins that may change state with a sign-in cookie: the public address and the written extra ones, each exactly. */
export function allowedOrigins(publicBaseUrl: string, extra: string | undefined): string[] {
  const listed = (extra ?? '').split(',').map((v) => v.trim()).filter((v) => v !== '');
  if (listed.some((v) => !ORIGIN.test(v))) throw new ConfigInvalidException('ALLOWED_ORIGINS', 'invalid');
  return [new URL(publicBaseUrl).origin, ...listed];
}

export function assertSameDatabase(databaseUrl: string, connection: { readonly host: string; readonly port: number; readonly database: string }): void {
  const url = new URL(databaseUrl);
  if (url.hostname !== connection.host || Number(url.port || 5432) !== connection.port || url.pathname !== `/${connection.database}`) {
    throw new ConfigInvalidException('DATABASE_URL', 'invalid');
  }
}

export function openResources(settings: { connection: Parameters<typeof createDatabase>[0] & { host: string; port: number; database: string }; pool: Parameters<typeof createDatabase>[1] }, databaseUrl: string, cacheUrl: string): AppResources {
  assertSameDatabase(databaseUrl, settings.connection);
  const database = createDatabase(settings.connection, settings.pool);
  // one try per command, so a cache that is down is an answer and not a wait
  const cache = new Redis(cacheUrl, { maxRetriesPerRequest: 1 });
  cache.on('error', () => undefined);
  return {
    database,
    cache,
    async ready() {
      await database.raw('select 1');
      return (await cache.ping()) === 'PONG';
    },
    async close() {
      cache.disconnect();
      await database.destroy();
    },
  };
}

export async function serveApplication(app: HostedApp, options: HostOptions): Promise<void> {
  const port = Number(options.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new ConfigInvalidException('PORT', options.port ? 'invalid' : 'missing');
  const docs = options.apiDocs;
  new SecureBootstrap().apply(app, {
    appEnv: options.appEnv, publicBaseUrl: options.publicBaseUrl, maxBodyBytes: options.maxBodyBytes, docsEnabled: options.appEnv === 'local' && docs?.enabled === true, trustForwardedProto: true,
    // The contract is shown as committed: nothing is generated from the code, so the page cannot change it.
    ...(docs && { mountDocs: () => SwaggerModule.setup('api-docs', app as never, JSON.parse(readFileSync(docs.contractFile, 'utf8')) as never) }),
    allowedOrigins: allowedOrigins(options.publicBaseUrl, options.extraOrigins), pieces: options.pieces,
  });
  mountHealth(app.getHttpAdapter() as never, () => options.resources.ready());
  const stop = () => void app.close().then(() => options.resources.close()).finally(() => process.exit(0));
  process.once('SIGTERM', stop);
  process.once('SIGINT', stop);
  await app.listen(port, options.appEnv === 'local' ? '127.0.0.1' : '0.0.0.0');
}
