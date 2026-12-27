/**
 * @file    audit.interceptor.spec.ts
 * @module  Audit
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-03
 * @tc      TC-PLT01-012-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a route marked @Audited('action') gets its entry written for it, in the same transaction as the route; a route
 * that is refused (401, 403) writes a refusal entry; an audit write that fails refuses the action.
 */
import 'reflect-metadata';
import { lastValueFrom, of, throwError } from 'rxjs';
import { describe, expect, it } from 'vitest';
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { BaseException } from '@libs/common';
import { AuditWriteFailedException } from '../errors/audit-write-failed.exception.js';
import { Audited, AuditInterceptor } from './audit.interceptor.js';

class Admin {
  @Audited('close dealer')
  close(): void {}
  open(): void {}
}
const request = { method: 'POST', url: '/admin/dealers/9/close?x=1', caller: { userId: 'u-1', tenantId: 't-1' } };
const ctxOf = (handler: () => void, req: Record<string, unknown> = request) =>
  ({ getHandler: () => handler, getClass: () => Admin, switchToHttp: () => ({ getRequest: () => req }) }) as unknown as ExecutionContext;

function setup(over: { auditFails?: boolean } = {}) {
  const audit: { kind: string; what: string; result: string; request: unknown }[] = [];
  const events: string[] = [];
  const state = { committed: [] as string[] };
  const tx = {
    async run<T>(work: () => Promise<T>): Promise<T> {
      const before = audit.length;
      events.push('begin');
      try {
        const out = await work();
        events.push('commit');
        return out;
      } catch (e) {
        audit.length = before;
        events.push('rollback');
        throw e;
      }
    },
  };
  const writer = {
    async record(e: { kind: string; what: string; result: string; request?: unknown }) {
      if (over.auditFails) throw new AuditWriteFailedException(new Error('down'));
      audit.push({ kind: e.kind, what: e.what, result: e.result, request: e.request });
    },
  };
  return { audit, events, state, interceptor: new AuditInterceptor(writer as never, tx) };
}
const okHandler = { handle: () => of({ done: true }) } as CallHandler;

describe('AuditInterceptor.intercept', () => {
  it('writes an action entry for a route marked @Audited, after it succeeded, and returns the body unchanged', async () => {
    const { audit, interceptor } = setup();
    const body = await lastValueFrom(interceptor.intercept(ctxOf(Admin.prototype.close), okHandler));
    expect(body).toEqual({ done: true });
    expect(audit).toHaveLength(1);
    expect(audit[0]).toMatchObject({ kind: 'action', result: 'applied' });
    expect(audit[0]!.what).toBe('close dealer: POST /admin/dealers/9/close');
    expect(audit[0]!.request).toBe(request);
  });

  it('leaves a route without @Audited alone (nothing written, handler runs once)', async () => {
    const { audit, events, interceptor } = setup();
    let ran = 0;
    await lastValueFrom(interceptor.intercept(ctxOf(Admin.prototype.open), { handle: () => { ran += 1; return of(1); } } as CallHandler));
    expect(audit).toEqual([]);
    expect(events).toEqual([]);
    expect(ran).toBe(1);
  });

  it('runs the route and the entry in ONE transaction', async () => {
    const { events, interceptor } = setup();
    await lastValueFrom(interceptor.intercept(ctxOf(Admin.prototype.close), okHandler));
    expect(events).toEqual(['begin', 'commit']);
  });

  it('refuses the action when the entry cannot be written (nothing is kept)', async () => {
    const { audit, events, interceptor } = setup({ auditFails: true });
    await expect(lastValueFrom(interceptor.intercept(ctxOf(Admin.prototype.close), okHandler))).rejects.toBeInstanceOf(AuditWriteFailedException);
    expect(audit).toEqual([]);
    expect(events).toEqual(['begin', 'rollback']);
  });

  it('writes a refusal entry when the route is refused with 401 or 403, and passes the same error on', async () => {
    for (const status of [401, 403]) {
      const { audit, interceptor } = setup();
      const error = new BaseException('X', 'm', status);
      await expect(lastValueFrom(interceptor.intercept(ctxOf(Admin.prototype.close), { handle: () => throwError(() => error) } as CallHandler))).rejects.toBe(error);
      expect(audit).toHaveLength(1);
      expect(audit[0]).toMatchObject({ kind: 'refusal', result: 'refused' });
    }
  });

  it('writes a failure entry for any other error, and passes the same error on', async () => {
    const { audit, interceptor } = setup();
    const error = new Error('boom');
    await expect(lastValueFrom(interceptor.intercept(ctxOf(Admin.prototype.close), { handle: () => throwError(() => error) } as CallHandler))).rejects.toBe(error);
    expect(audit[0]).toMatchObject({ kind: 'action', result: 'failure' });
  });

  it('on an error path the original error is kept even if the entry cannot be written', async () => {
    const { interceptor } = setup({ auditFails: true });
    const error = new BaseException('X', 'm', 403);
    await expect(lastValueFrom(interceptor.intercept(ctxOf(Admin.prototype.close), { handle: () => throwError(() => error) } as CallHandler))).rejects.toBe(error);
  });

  it('keeps the query string out of the entry text', async () => {
    const { audit, interceptor } = setup();
    await lastValueFrom(interceptor.intercept(ctxOf(Admin.prototype.close, { ...request, url: '/x?token=abc123' }), okHandler));
    expect(audit[0]!.what).not.toContain('abc123');
  });
});
