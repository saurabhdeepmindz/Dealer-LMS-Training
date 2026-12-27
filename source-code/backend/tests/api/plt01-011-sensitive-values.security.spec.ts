/**
 * @file    plt01-011-sensitive-values.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-IN-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the four security tests of the story "Platform keeps sensitive values out of
 * responses and logs and never leaks failure detail", run against the built classes. Results go to
 * docs/releases/R1/sprints/S01/test-results/security/.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { lastValueFrom, of, throwError } from 'rxjs';
import { afterAll, describe, expect, it } from 'vitest';
import { BadRequestException } from '@nestjs/common';
import type { ArgumentsHost, CallHandler, ExecutionContext } from '@nestjs/common';
import { BaseException, LogMasker } from '@libs/common';
import { InternalErrorException, ResponseMapper, StandardErrorFilter } from '@libs/core';
import { MaskedLogger } from '@libs/observability';
import { NoStoreInterceptor } from '@libs/security';

const SCAN = join(import.meta.dirname, '..', '..', 'scripts', 'security-gates', 'scan-test-logs.cjs');
const tmp = mkdtempSync(join(tmpdir(), 'plt01-011-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

const record = {
  id: 'u-1',
  name: 'Asha',
  password: 'hunter2-secret',
  refresh_token: 'rt-secret-555',
  apiKey: 'key-secret-777',
  mobileNumber: '+91 98765 43210',
};
const SECRETS = ['hunter2-secret', 'rt-secret-555', 'key-secret-777', '98765'];

describe('US-PLT01-011 security tests', () => {
  /**
   * @tc TC-PLT01-011-S01
   * @ac AC-US-PLT01-011-01
   * @owasp A09 AC-SEC-PLT-10 (masked or omitted sensitive fields)
   * Given a response or a log line that carries a sensitive field, when it is produced,
   * then the field is masked or left out.
   */
  it('TC-PLT01-011-S01 sensitive field is masked or left out of responses and log lines', () => {
    const response = JSON.stringify(new ResponseMapper().map(record, ['id', 'name', 'password', 'refresh_token', 'apiKey', 'mobileNumber']));
    const lines: string[] = [];
    const logger = new MaskedLogger((_l, line) => lines.push(line));
    logger.log('user read', record);
    logger.warn(`retry password=${record.password} token=${record.refresh_token}`);
    const masked = JSON.stringify(new LogMasker().mask(record));
    for (const text of [response, lines.join('\n'), masked]) {
      for (const secret of SECRETS) expect(text).not.toContain(secret);
      expect(text).toContain(text === response || text === masked ? 'Asha' : 'user read');
    }
    expect(response).toContain('3210');
  });

  /**
   * @tc TC-PLT01-011-S02
   * @ac AC-US-PLT01-011-02
   * @owasp A02 AC-SEC-PLT-11 (no-store on sensitive responses)
   * Given a response that carries sensitive data, when it is returned,
   * then it tells browsers and proxies not to store it.
   */
  it('TC-PLT01-011-S02 sensitive responses carry no-store', async () => {
    const headers: Record<string, string> = {};
    const res = { setHeader: (k: string, v: string) => void (headers[k.toLowerCase()] = v) };
    const ctx = { switchToHttp: () => ({ getResponse: () => res }) } as unknown as ExecutionContext;
    const interceptor = new NoStoreInterceptor();
    await lastValueFrom(interceptor.intercept(ctx, { handle: () => of({ accessToken: 'x' }) } as CallHandler));
    expect(headers['cache-control']).toBe('no-store');
    const failing = {} as Record<string, string>;
    const failRes = { setHeader: (k: string, v: string) => void (failing[k.toLowerCase()] = v) };
    const failCtx = { switchToHttp: () => ({ getResponse: () => failRes }) } as unknown as ExecutionContext;
    await expect(lastValueFrom(interceptor.intercept(failCtx, { handle: () => throwError(() => new Error('x')) } as CallHandler))).rejects.toThrow();
    expect(failing['cache-control']).toBe('no-store');
  });

  /**
   * @tc TC-PLT01-011-S03
   * @ac AC-US-PLT01-011-03
   * @owasp A05 AC-SEC-PLT-30 (standard failure body)
   * Given any failure, when the server answers, then the body is the standard failure body
   * without stack, query, path or library names.
   */
  it('TC-PLT01-011-S03 failure answers use the standard body and leak no detail', () => {
    const failures: unknown[] = [
      new BaseException('FORBIDDEN', 'You do not have the right for this action.', 403),
      new InternalErrorException(new Error('SELECT * FROM users failed in node_modules/pg')),
      new BadRequestException('Cannot POST /api/internal/path'),
      Object.assign(new TypeError('x is undefined at C:\\app\\src\\a.ts:1:1'), { stack: 'TypeError at /app/node_modules/typeorm/q.js:2:2' }),
      'plain string failure',
      null,
    ];
    for (const failure of failures) {
      let sent: { status?: number; body?: Record<string, unknown> } = {};
      const res = { status(c: number) { sent.status = c; return res; }, json(b: Record<string, unknown>) { sent.body = b; return res; } };
      const host = { switchToHttp: () => ({ getResponse: () => res, getRequest: () => ({ headers: {} }) }) } as unknown as ArgumentsHost;
      new StandardErrorFilter(new MaskedLogger(() => undefined)).catch(failure, host);
      expect(Object.keys(sent.body!).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
      expect(String(sent.body!.requestId).length).toBeGreaterThan(0);
      const text = JSON.stringify(sent.body);
      for (const leak of ['stack', 'node_modules', 'C:\\', '/app', 'SELECT', 'typeorm', 'TypeError', 'Cannot POST', '.ts:']) expect(text).not.toContain(leak);
      sent = {};
    }
  });

  /**
   * @tc TC-PLT01-011-S04
   * @ac AC-US-PLT01-011-04
   * @owasp A09 AC-SEC-PLT-56 (no secret in test-run logs)
   * Given the logs of a test run, when they are scanned, then no secret or unmasked
   * sensitive value is present.
   */
  it('TC-PLT01-011-S04 test-run logs hold no secret or unmasked sensitive value', () => {
    const lines: string[] = [];
    const logger = new MaskedLogger((_l, line) => lines.push(line));
    logger.log('sign in', record);
    logger.error(`failed password=${record.password}`, new Error(`token=${record.refresh_token}`));
    const clean = join(tmp, 'clean.log');
    writeFileSync(clean, `${lines.join('\n')}\n`);
    const ok = spawnSync('node', [SCAN, clean]);
    expect(ok.status).toBe(0);

    const planted = join(tmp, 'planted.log');
    writeFileSync(planted, `${lines.join('\n')}\nlogin password=${record.password}\n`);
    const bad = spawnSync('node', [SCAN, planted]);
    expect(bad.status).toBe(1);
    expect(bad.stderr.toString()).toContain('planted.log:');
    expect(bad.stderr.toString() + bad.stdout.toString()).not.toContain(record.password);
  });
});
