/**
 * @file    log-masker.service.spec.ts
 * @module  Common
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-BE-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: checks that LogMasker hides every sensitive value in a record and in a log line.
 */
import { describe, expect, it } from 'vitest';
import { LogMasker } from './log-masker.service.js';

describe('LogMasker', () => {
  const masker = new LogMasker();

  /**
   * @tc TC-PLT01-011-S01
   * @ac AC-US-PLT01-011-01
   * @owasp A09 AC-SEC-PLT-10
   * Given a record with sensitive fields, when it is masked, then no sensitive value remains.
   */
  it('TC-PLT01-011-S01 masks sensitive fields at any depth, whatever the spelling of the name', () => {
    const out = JSON.stringify(
      masker.mask({
        user: 'asha',
        Password: 'p@ss-1',
        nested: { refresh_token: 'rt-123', list: [{ 'api-key': 'k-999' }, { ok: 1 }] },
        Authorization: 'Bearer abc.def.ghi',
      }),
    );
    for (const secret of ['p@ss-1', 'rt-123', 'k-999', 'abc.def.ghi']) expect(out).not.toContain(secret);
    expect(out).toContain('asha');
  });

  it('keeps only the last four digits of a mobile number', () => {
    const out = masker.mask({ mobileNumber: '+91 98765 43210', phone: '9876543210' }) as Record<string, string>;
    expect(out.mobileNumber).toBe('******3210');
    expect(out.phone).toBe('******3210');
  });

  it('does not change the original record and keeps other values', () => {
    const input = { password: 'x', count: 3, flag: true, none: null };
    const out = masker.mask(input) as Record<string, unknown>;
    expect(input.password).toBe('x');
    expect(out.count).toBe(3);
    expect(out.flag).toBe(true);
    expect(out.none).toBeNull();
  });

  it('survives a record that points to itself and a very deep record', () => {
    const loop: Record<string, unknown> = { name: 'a' };
    loop.self = loop;
    expect(() => masker.mask(loop)).not.toThrow();
    let deep: Record<string, unknown> = { token: 't-deep' };
    for (let i = 0; i < 50; i++) deep = { child: deep };
    expect(JSON.stringify(masker.mask(deep))).not.toContain('t-deep');
  });

  it('turns an error into name and message only, with no stack', () => {
    const out = JSON.stringify(masker.mask({ err: new Error('boom password=abc123') }));
    expect(out).not.toContain('stack');
    expect(out).not.toContain('abc123');
  });

  /**
   * @tc TC-PLT01-011-S04
   * @ac AC-US-PLT01-011-04
   * @owasp A09 AC-SEC-PLT-56
   * Given a log line with secrets, when it is masked, then no secret or unmasked value remains.
   */
  it('TC-PLT01-011-S04 masks secrets inside a log line', () => {
    const lines = [
      'login failed password=hunter2 user=asha',
      'body {"token":"tok-abc","user":"asha"}',
      'header Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.sig123',
      'otp: 482913 sent',
      'mobileNumber=9876543210 verified',
    ];
    const out = lines.map((l) => masker.maskLine(l)).join('\n');
    for (const secret of ['hunter2', 'tok-abc', 'sig123', '482913', '9876543']) expect(out).not.toContain(secret);
    expect(out).toContain('user=asha');
    expect(out).toContain('3210');
  });

  it('leaves a harmless line as it is', () => {
    expect(masker.maskLine('server started on port 3000')).toBe('server started on port 3000');
  });
});
