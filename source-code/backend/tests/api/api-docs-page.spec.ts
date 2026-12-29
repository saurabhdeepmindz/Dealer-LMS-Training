/**
 * @file    api-docs-page.spec.ts
 * @module  Tests
 * @story   DEF-PLT-003
 *
 * In plain words: the API documentation page shows the committed contract, and it is there only on a developer's machine.
 * Real applications are started on 127.0.0.1 and asked for the page; no database or cache is needed for that.
 */
import 'reflect-metadata';
import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { StandardErrorFilter, serveApplication } from '@libs/core';

const CONTRACT = join(import.meta.dirname, '..', '..', '..', '..', 'docs', 'openapi', 'customer.v1.json');
const PAGES = ['/api-docs', '/api-docs-json', '/api-docs/swagger-ui-init.js'];

@Module({})
class EmptyModule {}

const open: { close(): Promise<unknown> }[] = [];
afterEach(async () => {
  for (const app of open.splice(0)) await app.close();
});

const freePort = (): Promise<number> =>
  new Promise((resolve) => {
    const probe = createServer().listen(0, '127.0.0.1', () => {
      const { port } = probe.address() as AddressInfo;
      probe.close(() => resolve(port));
    });
  });

async function start(appEnv: string, enabled: boolean): Promise<string> {
  const app = await NestFactory.create(EmptyModule, { logger: false });
  open.push(app);
  const port = await freePort();
  await serveApplication(app as never, {
    appEnv, publicBaseUrl: 'https://lms.example.test', port: String(port), maxBodyBytes: 1000,
    pieces: { standardErrorFilter: new StandardErrorFilter({ error: () => undefined } as never) },
    resources: { database: {} as never, cache: {} as never, ready: async () => true, close: async () => undefined },
    apiDocs: { enabled, contractFile: CONTRACT },
  });
  return `http://127.0.0.1:${port}`;
}
// Outside local the start-up refuses plain http unless the load balancer says the caller used https.
const get = (address: string) => fetch(address, { headers: { 'x-forwarded-proto': 'https' }, redirect: 'manual' });

describe('DEF-PLT-003 the API documentation page', () => {
  it('in local, shows the committed contract', async () => {
    const base = await start('local', true);
    expect((await get(`${base}/api-docs`)).status).toBe(200);
    expect(await (await get(`${base}/api-docs-json`)).json()).toEqual(JSON.parse(readFileSync(CONTRACT, 'utf8')));
  });

  it('in local with DOCS_ENABLED false, is not there', async () => {
    const base = await start('local', false);
    for (const page of PAGES) expect((await get(`${base}${page}`)).status, page).toBe(404);
  });

  it.each(['test', 'staging', 'production'])('in %s, is not there even with DOCS_ENABLED true', async (appEnv) => {
    const base = await start(appEnv, true);
    for (const page of PAGES) expect((await get(`${base}${page}`)).status, page).toBe(404);
  });
});
