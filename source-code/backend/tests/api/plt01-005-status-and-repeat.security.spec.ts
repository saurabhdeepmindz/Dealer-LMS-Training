/**
 * @file    plt01-005-status-and-repeat.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-IN-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the three security tests of the story "Platform lets an item change status only by an allowed step, once,
 * and keeps a threat note for each sensitive flow", run against the built classes: the status policy, the repeat interceptor
 * with its in-memory repository, and the threat note template and check. Results go to
 * docs/releases/R2/sprints/S03/test-results/security/.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { defer, firstValueFrom, of } from 'rxjs';
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { BaseException } from '@libs/common';
import {
  IdempotencyInterceptor,
  IllegalTransitionException,
  InMemoryIdempotencyRecordRepository,
  StatusTransitionPolicy,
  defineTransitionTable,
} from '@libs/core';

const NOTES = join(import.meta.dirname, '..', '..', '..', '..', 'docs', 'foundation', 'threat-notes');
const CHECK = join(import.meta.dirname, '..', '..', 'scripts', 'security-gates', 'check-threat-notes.cjs');
type Finding = { rule: string };
const { ThreatNoteCheck } = createRequire(import.meta.url)(CHECK) as { ThreatNoteCheck: new () => { run(o: { notesDir: string; flows?: string[] }): Finding[] } };

describe('US-PLT01-005 security tests', () => {
  /**
   * @tc TC-PLT01-005-S01
   * @ac AC-US-PLT01-005-01
   * @owasp AC-SEC-PLT-20
   * Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged.
   */
  it('TC-PLT01-005-S01 an item changes status only by an allowed step; any other change is refused and the status is unchanged', () => {
    const table = defineTransitionTable('enrolment', { draft: ['active'], active: ['completed', 'cancelled'], completed: [], cancelled: [] });
    const policy = new StatusTransitionPolicy();
    const statuses = Object.keys(table.allowed);
    let refused = 0;
    for (const from of statuses) {
      for (const to of statuses) {
        const item = { status: from };
        if (table.allowed[from].includes(to)) {
          expect(() => policy.assertAllowed(table, item.status, to)).not.toThrow();
          continue;
        }
        try {
          policy.assertAllowed(table, item.status, to);
          expect.unreachable(`${from} -> ${to} must be refused`);
        } catch (e) {
          expect(e).toBeInstanceOf(IllegalTransitionException);
          expect((e as BaseException).status).toBe(409);
          expect(JSON.stringify((e as BaseException).toBody('req-12345678'))).not.toMatch(new RegExp(`${from}|${to}`));
          refused += 1;
        }
        expect(item.status).toBe(from);
      }
    }
    expect(refused).toBe(statuses.length * statuses.length - 3);
  });

  /**
   * @tc TC-PLT01-005-S02
   * @ac AC-US-PLT01-005-02
   * @owasp AC-SEC-PLT-21
   * Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect.
   */
  it('TC-PLT01-005-S02 an action sent twice has its effect once; a parallel second gets 409; a replay gets the first answer', async () => {
    const bodies = new Map<string, unknown>();
    const interceptor = new IdempotencyInterceptor({
      repository: new InMemoryIdempotencyRecordRepository(),
      store: { async put(b) { const ref = `ref-${bodies.size}`; bodies.set(ref, b); return ref; }, async get(r) { return bodies.get(r); } },
      maxAgeSeconds: 86400,
    });
    const request = () => {
      const response = { statusCode: 201, status(n: number) { this.statusCode = n; return this; }, setHeader() {} };
      const req = { method: 'POST', originalUrl: '/orders', headers: { 'idempotency-key': 'key-12345678' }, caller: { userId: 'u-1', tenantId: 't-1' } };
      return { response, context: { switchToHttp: () => ({ getRequest: () => req, getResponse: () => response }) } as unknown as ExecutionContext };
    };
    let effects = 0;
    let open: () => void = () => {};
    const gate = new Promise<void>((r) => { open = r; });
    const action: CallHandler = { handle: () => defer(async () => { effects += 1; await gate; return { orderId: `o-${effects}` }; }) };

    const first = firstValueFrom(interceptor.intercept(request().context, action));
    await new Promise((r) => setTimeout(r, 5));
    const parallel = await firstValueFrom(interceptor.intercept(request().context, action)).catch((e: unknown) => e);
    expect((parallel as BaseException).status).toBe(409);
    open();
    expect(await first).toEqual({ orderId: 'o-1' });

    const replay = await firstValueFrom(interceptor.intercept(request().context, { handle: () => of({ orderId: 'WRONG' }) }));
    expect(replay).toEqual({ orderId: 'o-1' });
    expect(effects).toBe(1);
  });

  /**
   * @tc TC-PLT01-005-S03
   * @ac AC-US-PLT01-005-03
   * @owasp AC-SEC-PLT-23
   * Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them.
   */
  it('TC-PLT01-005-S03 a threat note has abuse cases and answering controls; the check refuses the template as it stands and a flow with no note', () => {
    const template = readFileSync(join(NOTES, 'THREAT-NOTE-TEMPLATE.md'), 'utf8');
    const dir = mkdtempSync(join(tmpdir(), 's03-'));
    try {
      writeFileSync(join(dir, 'THREAT-NOTE-money.md'), template);
      expect(new ThreatNoteCheck().run({ notesDir: dir }).map((f) => f.rule)).toContain('placeholder-left');

      const filled = template
        .replace(/<[^>\n]+>/g, 'text')
        .replace('| A1 | text | text |', '| A1 | an insider | pays out twice |')
        .replace('| text | A1 | text |', '| each payout is repeat-protected | A1 | AC-SEC-PLT-21 |');
      writeFileSync(join(dir, 'THREAT-NOTE-money.md'), filled);
      expect(new ThreatNoteCheck().run({ notesDir: dir })).toEqual([]);

      const missing = new ThreatNoteCheck().run({ notesDir: dir, flows: ['money', 'sign-in'] });
      expect(missing).toContainEqual(expect.objectContaining({ rule: 'missing-note', detail: 'sign-in' }));

      const run = spawnSync('node', [CHECK, '--notes', NOTES], { encoding: 'utf8' });
      expect(run.status).toBe(0);
      expect(run.stdout).toContain('Threat note check: PASS');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
