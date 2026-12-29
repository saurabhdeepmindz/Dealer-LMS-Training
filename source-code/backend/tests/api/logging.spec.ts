/**
 * @file    logging.spec.ts
 * @module  Tests
 * @story   DEF-PLT-003
 *
 * In plain words: every line, ours and the framework's, is one masked JSON line with the tenant and request id when they
 * are known; headers and cookies are never written. A real application is started on 127.0.0.1. All values are made up.
 */
import 'reflect-metadata';
import { Controller, Logger, Module, Post } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { createServer } from 'node:net';
import type { AddressInfo } from 'node:net';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LogMasker } from '@libs/common';
import { StandardErrorFilter, serveApplication } from '@libs/core';
import { TenantContext } from '@libs/database';
import { MaskedLogger, frameworkLogger } from '@libs/observability';

const written: string[] = [];
const capture = (): void => {
  for (const stream of [process.stdout, process.stderr]) {
    vi.spyOn(stream, 'write').mockImplementation((chunk: unknown) => {
      written.push(String(chunk));
      return true;
    });
  }
};
const open: { close(): Promise<unknown> }[] = [];
afterEach(async () => {
  vi.restoreAllMocks();
  written.length = 0;
  for (const app of open.splice(0)) await app.close();
});
const lines = (): Record<string, any>[] => written.filter((w) => w.startsWith('{')).map((w) => JSON.parse(w) as Record<string, any>);

const freePort = (): Promise<number> =>
  new Promise((resolve) => {
    const probe = createServer().listen(0, '127.0.0.1', () => {
      const { port } = probe.address() as AddressInfo;
      probe.close(() => resolve(port));
    });
  });

describe('DEF-PLT-003 the framework logs one masked JSON line', () => {
  it('masks secrets in the text, in fields and in an error, and writes no stack', () => {
    capture();
    const framework = frameworkLogger();
    framework.error('refused token=tok-777 for Bearer abc.def.ghi', 'Probe');
    framework.warn({ password: 'p@ss-1', nested: { otp: '482913' }, mobileNumber: '9876543210' } as never, 'Probe');
    framework.error(new Error('bad password=hunter2'), 'Probe');
    const out = written.join('');
    for (const secret of ['tok-777', 'abc.def.ghi', 'p@ss-1', '482913', '9876543210', 'hunter2', '"stack"']) expect(out).not.toContain(secret);
    expect(lines()).toHaveLength(3);
    expect(lines()[0]).toMatchObject({ level: 'error' });
    expect(out).toContain('******3210');
  });

  it('keeps to warnings and errors, as the applications did before', () => {
    capture();
    frameworkLogger().log('a start-up message', 'Probe');
    expect(written).toEqual([]);
  });
});

describe('DEF-PLT-003 our own lines keep their masking and gain the ids', () => {
  const contexts: unknown[] = [
    { user: 'asha', password: 'p@ss-1', mobile_number: '9876543210', Authorization: 'Bearer abc.def.ghi' },
    { list: [{ refreshToken: 'rt-1' }, 'token=in-a-string'], error: new Error('secret=s-1') },
    { big: 10n, when: new Date(0), deep: { a: { b: { c: { apiKey: 'k-999' } } } } },
  ];

  it.each(contexts)('writes the context exactly as the masker gives it (%#)', (context) => {
    const out: string[] = [];
    new MaskedLogger((_level, line) => out.push(line)).warn('probe', context);
    const expected = JSON.parse(JSON.stringify(new LogMasker().mask(context), (_k, v: unknown) => (typeof v === 'bigint' ? v.toString() : v))) as unknown;
    expect((JSON.parse(out[0]!) as { context: unknown }).context).toEqual(expected);
    for (const secret of ['p@ss-1', '9876543210', 'abc.def.ghi', 'rt-1', 'in-a-string', 's-1', 'k-999']) expect(out[0]).not.toContain(secret);
  });

  it('adds the tenant id of the request, and nothing when there is none', () => {
    const out: string[] = [];
    const logger = new MaskedLogger((_level, line) => out.push(line));
    logger.log('outside');
    new TenantContext().run({ tenantId: 'tenant-7' }, () => logger.log('inside'));
    expect(JSON.parse(out[0]!)).not.toHaveProperty('tenantId');
    expect(JSON.parse(out[1]!)).toMatchObject({ tenantId: 'tenant-7', message: 'inside' });
  });
});

@Controller()
class FailingController {
  @Post('fail')
  fail(): never {
    new Logger('Probe').warn('before the failure');
    throw new Error('the store is down, password=hunter2');
  }
}
@Module({ controllers: [FailingController] })
class FailingModule {}

describe('DEF-PLT-003 in a started application', () => {
  it('gives the caller and the lines one request id, and writes no header, cookie or body', async () => {
    const out: string[] = [];
    const own = new MaskedLogger((_level, line) => out.push(line));
    capture();
    const app = await NestFactory.create(FailingModule, { logger: frameworkLogger() });
    open.push(app);
    const port = await freePort();
    await serveApplication(app as never, {
      appEnv: 'local', publicBaseUrl: 'http://127.0.0.1', port: String(port), maxBodyBytes: 1000,
      pieces: { standardErrorFilter: new StandardErrorFilter(own) },
      resources: { database: {} as never, cache: {} as never, ready: async () => true, close: async () => undefined },
    });
    const answer = await fetch(`http://127.0.0.1:${port}/fail`, {
      method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer zz.yy.xx', 'x-probe': 'header-marker' }, body: '{"note":"body-marker"}',
    });
    const { requestId } = (await answer.json()) as { requestId: string };
    expect(answer.status).toBe(500);
    const ours = JSON.parse(out[0]!) as { requestId: string; context: { requestId: string } };
    expect([ours.requestId, ours.context.requestId]).toEqual([requestId, requestId]);
    expect(lines().find((l) => String(l.message).includes('before the failure'))).toMatchObject({ requestId });
    const everything = out.join('') + written.join('');
    for (const kept of ['zz.yy.xx', 'header-marker', 'body-marker', 'hunter2']) expect(everything).not.toContain(kept);
  });
});
