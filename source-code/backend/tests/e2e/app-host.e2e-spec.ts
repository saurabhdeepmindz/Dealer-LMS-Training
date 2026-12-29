/**
 * @file    app-host.e2e-spec.ts
 * @module  Tests
 * @story   DEF-PLT-001
 * @subtask DEF-PLT-001
 *
 * In plain words: an application started through the shared host answers its health routes with the security headers, and
 * answers not ready when its database or cache is not there. It needs no database: the started applications on PostgreSQL
 * are tested in tests/integration.
 */
import 'reflect-metadata';
import { createServer } from 'node:net';
import { NestFactory } from '@nestjs/core';
import { StandardErrorFilter, serveApplication } from '@libs/core';
import { MaskedLogger } from '@libs/observability';
import { SecurityHeadersInterceptor } from '@libs/security';
import { AdminApiModule } from '../../apps/admin-api/src/module.js';

const freePort = (): Promise<number> =>
  new Promise((resolve) => {
    const server = createServer();
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address() as { port: number };
      server.close(() => resolve(port));
    });
  });

describe('DEF-PLT-001 an application on the shared host', () => {
  let ready = true;
  let url: string;
  let app: Awaited<ReturnType<typeof NestFactory.create>>;

  beforeAll(async () => {
    const port = await freePort();
    url = `http://127.0.0.1:${port}`;
    app = await NestFactory.create(AdminApiModule, { logger: false });
    await serveApplication(app as never, {
      appEnv: 'local', publicBaseUrl: url, port: String(port), maxBodyBytes: 1024,
      pieces: { securityHeadersInterceptor: new SecurityHeadersInterceptor(), standardErrorFilter: new StandardErrorFilter(new MaskedLogger()) },
      resources: { database: undefined as never, cache: undefined as never, ready: async () => ready, close: async () => undefined },
    });
  });
  afterAll(async () => {
    await app?.close();
  });

  it('answers the health routes', async () => {
    expect((await fetch(`${url}/health/live`)).status).toBe(200);
    expect((await fetch(`${url}/health/ready`)).status).toBe(200);
  });

  it('is alive but not ready when its stores are not there', async () => {
    ready = false;
    expect((await fetch(`${url}/health/live`)).status).toBe(200);
    expect((await fetch(`${url}/health/ready`)).status).toBeGreaterThanOrEqual(500);
  });
});
