/**
 * @file    scan-test-logs.spec.ts
 * @module  Scripts
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-IN-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: runs the log scan against temporary log files: a clean one passes, one with a planted secret fails.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { MaskedLogger } from '@libs/observability';

const SCRIPT = join(import.meta.dirname, 'scan-test-logs.cjs');
const { LogScan } = createRequire(import.meta.url)(SCRIPT) as { LogScan: new () => { run(paths: string[]): Array<{ file: string; line: number; rule: string }> } };

let dir: string;
beforeAll(() => { dir = mkdtempSync(join(tmpdir(), 'logscan-')); });
afterAll(() => rmSync(dir, { recursive: true, force: true }));
const write = (name: string, text: string) => { const f = join(dir, name); writeFileSync(f, text); return f; };

describe('LogScan', () => {
  /**
   * @tc TC-PLT01-011-S04
   * @ac AC-US-PLT01-011-04
   * @owasp A09 AC-SEC-PLT-56
   * Given the logs of a test run, when they are scanned, then no secret or unmasked sensitive value is present.
   */
  it('TC-PLT01-011-S04 finds nothing in a log written by MaskedLogger', () => {
    const lines: string[] = [];
    const logger = new MaskedLogger((_l, line) => lines.push(line));
    logger.log('login', { user: 'asha', password: 'hunter2', mobileNumber: '9876543210', token: 'abc.def.ghi' });
    logger.error('failed password=hunter2 Authorization: Bearer abc.def.ghi', new Error('otp=123456'));
    const file = write('clean.log', `server started on port 3000\n${lines.join('\n')}\n`);
    expect(new LogScan().run([file])).toEqual([]);
    expect(execFileSync('node', [SCRIPT, file]).toString()).toContain('no secret');
  });

  it.each([
    ['password pair', 'login password=hunter2 user=asha', 'sensitive-value'],
    ['json token', '{"user":"a","refreshToken":"rt-98765"}', 'sensitive-value'],
    ['bearer header', 'Authorization: Bearer abcdef123456', 'bearer-token'],
    ['jwt', 'got eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.c2lnbmF0dXJl here', 'jwt'],
    ['private key', '-----BEGIN RSA PRIVATE KEY-----', 'private-key'],
    ['cloud key', 'key AKIAIOSFODNN7EXAMPLE used', 'cloud-access-key'],
    ['database password in a url', 'connect postgres://app:s3cretpw@db:5432/lms', 'url-password'],
    ['unmasked mobile number', 'mobileNumber=9876543210 verified', 'sensitive-value'],
  ])('TC-PLT01-011-S04 fails on a planted %s, names file and line and never prints the value', (_n, text, rule) => {
    const file = write('bad.log', `ok line\n${text}\n`);
    const found = new LogScan().run([file]);
    expect(found).toHaveLength(1);
    expect(found[0]).toMatchObject({ file, line: 2, rule });
    const res = spawnSync('node', [SCRIPT, file]);
    expect(res.status).toBe(1);
    const output = res.stdout.toString() + res.stderr.toString();
    expect(output).toContain('bad.log:2');
    for (const secret of ['hunter2', 'rt-98765', 'abcdef123456', 's3cretpw', '9876543210', 'AKIAIOSFODNN7EXAMPLE']) expect(output).not.toContain(secret);
  });

  it('accepts masked values', () => {
    const file = write('masked.log', 'password=*** token=[REDACTED] mobileNumber=******3210 otp=***\n');
    expect(new LogScan().run([file])).toEqual([]);
  });

  it('does not read a test title as a logged value, but still reads a leak printed on another line', () => {
    const title = write('titles.log', ' \u2713 libs/x.spec.ts > CachePort > is a class token: a consumer asks Nest 3ms\n \u00d7 y.spec.ts > password: refused when empty 2ms\n');
    expect(new LogScan().run([title])).toEqual([]);
    const leak = write('leak.log', ' \u2713 libs/x.spec.ts > ok 3ms\npassword=hunter2\n');
    expect(new LogScan().run([leak])).toMatchObject([{ line: 2, rule: 'sensitive-value' }]);
  });

  it('scans every .log and .txt file of a folder, and fails on a missing path', () => {
    const sub = join(dir, 'tree'); mkdirSync(sub);
    writeFileSync(join(sub, 'a.log'), 'fine\n');
    writeFileSync(join(sub, 'b.txt'), 'secret=abc123\n');
    expect(new LogScan().run([sub])).toHaveLength(1);
    expect(spawnSync('node', [SCRIPT, join(dir, 'nope')]).status).toBe(2);
    expect(spawnSync('node', [SCRIPT]).status).toBe(2);
  });
});
