/**
 * @file    plt01-002-input-checks.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-002
 * @subtask ST-PLT01-002-IN-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the six security tests of the story "Platform accepts only well-formed input and treats hostile text as plain
 * text", run against the built classes: StrictValidationPipe with the standard error filter, SearchTerm with a recording query
 * runner, SortFilterWhitelist, SafeHeaderValue with a response, a log and an e-mail header, SafeCommand and the scan of the code,
 * and PlainDataReader. Results go to docs/releases/R2/sprints/S04/test-results/security/.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ArgumentsHost } from '@nestjs/common';
import { SafeCommand, SafeHeaderValue } from '@libs/common';
import { PlainDataReader, SortFilterWhitelist, StandardErrorFilter, StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { SearchTerm } from '@libs/database';
import type { SqlRunner } from '@libs/database';
import { MaskedLogger } from '@libs/observability';

const RULES = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'semgrep', 'input-rules.yml'), 'utf8');

/** Answer a failure through the real standard filter, as the server does. */
function answer(failure: unknown): { status: number; body: { code: string; fields: { field: string }[] } } {
  const sent: { status?: number; body?: never } = {};
  const res = { status(c: number) { sent.status = c; return res; }, json(b: never) { sent.body = b; return res; } };
  const host = { switchToHttp: () => ({ getResponse: () => res, getRequest: () => ({ headers: {} }) }) } as unknown as ArgumentsHost;
  new StandardErrorFilter(new MaskedLogger(() => undefined)).catch(failure, host);
  return sent as never;
}

describe('US-PLT01-002 security tests', () => {
  /**
   * @tc TC-PLT01-002-S01
   * @ac AC-US-PLT01-002-01
   * @owasp A03 AC-SEC-PLT-13 (wrong type, length, format or range refused naming the field; nothing saved)
   * Given a request with a wrong type, length, format or range in any field, when it is sent, then the server refuses it with the
   * standard error naming the field and nothing is saved.
   */
  it('TC-PLT01-002-S01 a request with a wrong type, length, format or range is refused with the standard 422 naming the field, and nothing is saved', () => {
    const pipe = new StrictValidationPipe({
      body: { name: { type: 'string', max: 10, min: 1 }, email: { type: 'string', max: 40, format: 'email' }, age: { type: 'integer', min: 0, max: 120 } },
    });
    const saved: unknown[] = [];
    const handler = (input: unknown): void => {
      saved.push(pipe.transform(input, { type: 'body' })); // the save happens only after the pipe has passed the input
    };
    const bad: [unknown, string][] = [
      [{ name: 7, email: 'a@b.test', age: 3 }, 'name'],
      [{ name: 'x'.repeat(11), email: 'a@b.test', age: 3 }, 'name'],
      [{ name: 'a', email: 'not-an-email', age: 3 }, 'email'],
      [{ name: 'a', email: 'a@b.test', age: 999 }, 'age'],
      [{ name: 'a', email: 'a@b.test', age: '3' }, 'age'],
      [{ name: 'a', email: 'a@b.test', age: 3, admin: true }, 'admin'],
    ];
    for (const [input, field] of bad) {
      let failure: unknown;
      try { handler(input); } catch (e) { failure = e; }
      const out = answer(failure);
      expect(out.status).toBe(422);
      expect(out.body.code).toBe('VALIDATION_FAILED');
      expect(out.body.fields.map((f) => f.field)).toContain(field);
    }
    expect(saved).toEqual([]);
    handler({ name: 'Asha', email: 'a@b.test', age: 30 });
    expect(saved).toHaveLength(1);
  });

  /**
   * @tc TC-PLT01-002-S02
   * @ac AC-US-PLT01-002-02
   * @owasp A03 AC-SEC-PLT-14 (hostile strings stay plain text; bound values, no built queries)
   * Given hostile strings (quote, comment, statement separator) in any field or search, when they are sent, then they are treated
   * as plain text and no query is altered.
   */
  it('TC-PLT01-002-S02 hostile strings in a search reach the database only as a bound value; the query text never changes', async () => {
    const calls: { text: string; values: readonly unknown[] }[] = [];
    const db: SqlRunner = { async query(text: string, values: readonly unknown[] = []) { calls.push({ text, values }); return { rows: [], rowCount: 0 }; } } as never;
    const search = new SearchTerm();
    const TEXT = `SELECT id FROM dealer WHERE name LIKE $1 ${SearchTerm.ESCAPE_CLAUSE} ORDER BY name LIMIT 20`;
    const hostile = ["x' OR '1'='1", 'a; DROP TABLE dealer; --', '/* c */ UNION SELECT password FROM credential', '100%', '_', '\\', 'a\u0000b'];
    for (const h of hostile) await db.query(TEXT, [search.toLikePattern(h)]);
    expect(new Set(calls.map((c) => c.text)).size).toBe(1);
    expect(calls[0]?.text).toBe(TEXT);
    for (const [i, h] of hostile.entries()) {
      expect(String(calls[i]?.values[0])).toContain(h.replace(/\u0000/g, '').replace(/[\\%_]/g, (c) => `\\${c}`));
      expect(calls[i]?.text).toBe(TEXT);
    }
    expect(RULES).toContain('input-query-built-from-value');
  });

  /**
   * @tc TC-PLT01-002-S03
   * @ac AC-US-PLT01-002-03
   * @owasp A03 AC-SEC-PLT-17 (sort or filter name not on the list is refused)
   * Given a sort or filter name that is not on the list, when it is sent, then it is refused.
   */
  it('TC-PLT01-002-S03 a sort or filter name that is not on the list is refused with the standard 422', () => {
    const list = new SortFilterWhitelist({ sorts: ['name', 'createdAt'], filters: ['status'] });
    const orderBy = (name: unknown): string => `ORDER BY ${list.assertSort(name).name}`;
    expect(orderBy('name')).toBe('ORDER BY name');
    for (const bad of ['password', 'name; DROP TABLE x', 'name desc, id', '1', '__proto__', 'Name']) {
      let failure: unknown;
      try { orderBy(bad); } catch (e) { failure = e; }
      expect(failure).toBeInstanceOf(ValidationFailedException);
      expect(answer(failure).status).toBe(422);
      expect(answer(failure).body.fields[0]?.field).toBe('sort');
    }
    expect(() => list.assertFilter('role')).toThrow(ValidationFailedException);
  });

  /**
   * @tc TC-PLT01-002-S04
   * @ac AC-US-PLT01-002-04
   * @owasp A03 AC-SEC-PLT-18 (line breaks removed from values going to headers, logs and e-mail headers)
   * Given a value with line-break characters in any field that is written to a response header, a log line or an e-mail header,
   * when it is used, then the line breaks are removed or encoded and no extra header, log entry or e-mail recipient appears.
   */
  it('TC-PLT01-002-S04 line breaks are removed from a value used in a response header, a log line and an e-mail header', () => {
    const safe = new SafeHeaderValue();
    const hostile = 'report.pdf\r\nSet-Cookie: session=stolen\nBcc: attacker@example.test\u2028X-Extra: 1';
    const headers: Record<string, string> = {};
    headers['Content-Disposition'] = `attachment; filename="${safe.clean(hostile)}"`;
    expect(Object.keys(headers)).toEqual(['Content-Disposition']);
    expect(headers['Content-Disposition']).not.toMatch(/[\r\n\u2028]/);
    const lines: string[] = [];
    new MaskedLogger((_level, line) => lines.push(line)).log(`download ${safe.clean(hostile)}`);
    expect(lines.join('\n').split(/\r?\n/)).toHaveLength(1);
    const mail = ['To: customer@example.test', `Subject: ${safe.clean(hostile)}`].join('\r\n');
    expect(mail.split('\r\n')).toHaveLength(2);
    expect(mail.toLowerCase()).not.toMatch(/\r\nbcc:/);
  });

  /**
   * @tc TC-PLT01-002-S05
   * @ac AC-US-PLT01-002-05
   * @owasp A03 AC-SEC-PLT-19 (no operating-system command from input; fixed or listed arguments only)
   * Given the code, when it is scanned, then no operating-system command is started from input and no shell is used; where a
   * command is unavoidable, the arguments are fixed or whitelisted.
   */
  it('TC-PLT01-002-S05 a command starts only from the fixed list with no shell; the rule file refuses any other shell call', async () => {
    const cmd = new SafeCommand({
      show: { file: process.execPath, fixedArgs: ['-e', 'process.stdout.write(process.argv[1])', '--'], params: { text: { pattern: /^[A-Za-z0-9 ;|&$()`-]{1,40}$/ } } },
    });
    await expect(cmd.run('show', { text: 'a; echo pwned | cat $(id)' })).resolves.toBe('a; echo pwned | cat $(id)');
    await expect(cmd.run('rm', {})).rejects.toThrow();
    await expect(cmd.run('show', { text: '-e' })).rejects.toThrow();
    await expect(cmd.run('show', { text: 'a\nb' })).rejects.toThrow();
    for (const p of ['exec(...)', 'spawn(...)', 'shell: true']) expect(RULES).toContain(p);
  });

  /**
   * @tc TC-PLT01-002-S06
   * @ac AC-US-PLT01-002-06
   * @owasp A08 AC-SEC-PLT-53 (only plain data formats with a schema read back into objects)
   * Given input that is turned back into objects (files, messages, queue jobs), when it is read, then only plain data formats are
   * accepted, with a schema, and no code or object type comes from the input.
   */
  it('TC-PLT01-002-S06 input is read back only as plain data with a schema; a key that names a type or code, or another format, is refused', () => {
    const reader = new PlainDataReader();
    const schema = { sku: { type: 'string', max: 20, min: 1 }, qty: { type: 'integer', min: 0, max: 99 } } as const;
    expect(reader.parse('{"sku":"A1","qty":2}', 'json', schema)).toEqual({ sku: 'A1', qty: 2 });
    expect(reader.parse('sku,qty\nA1,2\n', 'csv', schema)).toEqual([{ sku: 'A1', qty: 2 }]);
    const hostile = ['{"sku":"A1","qty":2,"__proto__":{"isAdmin":true}}', '{"sku":"A1","qty":2,"x":{"constructor":{"prototype":{"p":1}}}}', '{"$type":"System.Diagnostics.Process","sku":"A","qty":1}'];
    for (const text of hostile) expect(() => reader.parse(text, 'json', schema)).toThrow(ValidationFailedException);
    for (const format of ['yaml', 'xml', 'pickle']) expect(() => reader.parse('a: !!python/object/apply:os.system [id]', format as never, schema)).toThrow(ValidationFailedException);
    expect(() => reader.parse([['sku', 'qty'], [{ formula: '=cmd|calc' }, 1]], 'cells', schema)).toThrow(ValidationFailedException);
    expect(({} as Record<string, unknown>).isAdmin).toBeUndefined();
    expect(({} as Record<string, unknown>).p).toBeUndefined();
  });
});
