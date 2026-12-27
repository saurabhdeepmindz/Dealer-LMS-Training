/**
 * @file    standard-error.filter.spec.ts
 * @module  Core
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-BE-06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: checks that every failure of the server is answered with the standard body and no internal detail.
 */
import { BadRequestException, HttpException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import type { ArgumentsHost } from '@nestjs/common';
import { MaskedLogger } from '@libs/observability';
import { BaseException } from '@libs/common';
import { describe, expect, it } from 'vitest';
import { StandardErrorFilter } from './standard-error.filter.js';

const setup = (headers: Record<string, string> = {}) => {
  const sent: { status?: number; body?: Record<string, unknown> } = {};
  const res = {
    headersSent: false,
    status(code: number) { sent.status = code; return res; },
    json(body: Record<string, unknown>) { sent.body = body; return res; },
  };
  const host = { switchToHttp: () => ({ getResponse: () => res, getRequest: () => ({ headers }) }) } as unknown as ArgumentsHost;
  const logged: string[] = [];
  const filter = new StandardErrorFilter(new MaskedLogger((_l, line) => logged.push(line)));
  return { sent, host, logged, filter, res };
};
const LEAKS = ['stack', 'node_modules', 'C:\\', '/app/', 'postgres', 'SELECT', 'typeorm', 'prisma', 'TypeError', 'Cannot GET', '.ts:', 'at '];
const expectStandard = (sent: { body?: Record<string, unknown> }) => {
  expect(Object.keys(sent.body!).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
  expect(typeof sent.body!.requestId).toBe('string');
  expect((sent.body!.requestId as string).length).toBeGreaterThan(0);
  const text = JSON.stringify(sent.body);
  for (const leak of LEAKS) expect(text, leak).not.toContain(leak);
};

describe('StandardErrorFilter', () => {
  /**
   * @tc TC-PLT01-011-S03
   * @ac AC-US-PLT01-011-03
   * @owasp A05 AC-SEC-PLT-30
   * Given any failure, when the server answers, then the body is the standard failure body without detail.
   */
  it('TC-PLT01-011-S03 answers a platform exception with its fixed code and status', () => {
    const { sent, host, filter } = setup({ 'x-request-id': 'req-abc-123' });
    filter.catch(new BaseException('FORBIDDEN', 'You do not have the right for this action.', 403), host);
    expect(sent.status).toBe(403);
    expect(sent.body).toMatchObject({ code: 'FORBIDDEN', requestId: 'req-abc-123' });
    expectStandard(sent);
  });

  it.each([
    ['unknown TypeError with stack and path', () => Object.assign(new TypeError("Cannot read 'x' of undefined at /app/node_modules/typeorm/q.ts:1:2"), { stack: 'TypeError: at /app/x.ts:1:1' })],
    ['database error', () => new Error('relation "users" does not exist: SELECT * FROM users via postgres')],
    ['a thrown string', () => 'C:\\secret\\path failed'],
    ['null', () => null],
    ['undefined', () => undefined],
  ])('TC-PLT01-011-S03 answers %s with the standard 500 body and logs the detail', (_n, make) => {
    const { sent, host, logged, filter } = setup();
    filter.catch(make(), host);
    expect(sent.status).toBe(500);
    expect(sent.body!.code).toBe('INTERNAL_ERROR');
    expectStandard(sent);
    expect(logged).toHaveLength(1);
    expect(logged[0]).toContain(sent.body!.requestId as string);
    expect(logged[0]).not.toContain('"stack"');
  });

  it.each([
    [new UnauthorizedException('jwt expired at /app/auth.ts:9'), 401, 'UNAUTHORIZED'],
    [new NotFoundException('Cannot GET /api/hidden/path'), 404, 'NOT_FOUND'],
    [new BadRequestException(['email must be an email']), 400, 'BAD_REQUEST'],
    [new HttpException('too many typeorm calls', 429), 429, 'TOO_MANY_REQUESTS'],
    [new HttpException('teapot', 418), 418, 'REQUEST_FAILED'],
  ])('TC-PLT01-011-S03 answers a framework error %# with a fixed text, not its own message', (error, status, code) => {
    const { sent, host, filter } = setup();
    filter.catch(error, host);
    expect(sent.status).toBe(status);
    expect(sent.body!.code).toBe(code);
    expectStandard(sent);
  });

  it('makes a request id when the caller sent none or an unsafe one', () => {
    for (const headers of [{}, { 'x-request-id': '<script>alert(1)</script>' }, { 'x-request-id': 'a'.repeat(500) }] as Array<Record<string, string>>) {
      const { sent, host, filter } = setup(headers);
      filter.catch(new Error('x'), host);
      expect(sent.body!.requestId).toMatch(/^[A-Za-z0-9-]{8,64}$/);
    }
  });

  it('does not answer twice when the answer is already sent', () => {
    const { sent, host, filter, res } = setup();
    res.headersSent = true;
    filter.catch(new Error('x'), host);
    expect(sent.body).toBeUndefined();
  });

  it('does not log a secret that sits in the error message', () => {
    const { host, logged, filter } = setup();
    filter.catch(new Error('login failed password=hunter2'), host);
    expect(logged.join('')).not.toContain('hunter2');
  });
});
