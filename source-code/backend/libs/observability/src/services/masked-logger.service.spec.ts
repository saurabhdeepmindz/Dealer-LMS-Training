/**
 * @file    masked-logger.service.spec.ts
 * @module  Observability
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-BE-03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: checks that every line the logger writes is free of sensitive values.
 */
import { describe, expect, it } from 'vitest';
import { MaskedLogger } from './masked-logger.service.js';

const make = () => {
  const lines: Array<{ level: string; line: string }> = [];
  const logger = new MaskedLogger((level, line) => lines.push({ level, line }));
  return { lines, logger };
};

describe('MaskedLogger', () => {
  /**
   * @tc TC-PLT01-011-S01
   * @ac AC-US-PLT01-011-01
   * @owasp A09 AC-SEC-PLT-10
   * Given a log call that carries a sensitive field, when the line is written, then the field is masked.
   */
  it('TC-PLT01-011-S01 masks a sensitive field in the context of a log line', () => {
    const { lines, logger } = make();
    logger.log('user signed in', { user: 'asha', password: 'p@ss-1', mobileNumber: '9876543210' });
    const text = lines[0].line;
    expect(text).not.toContain('p@ss-1');
    expect(text).not.toContain('9876543210');
    expect(text).toContain('3210');
    expect(text).toContain('asha');
  });

  /**
   * @tc TC-PLT01-011-S04
   * @ac AC-US-PLT01-011-04
   * @owasp A09 AC-SEC-PLT-56
   * Given a log run, when its lines are read, then no secret or unmasked value is present.
   */
  it('TC-PLT01-011-S04 masks secrets written inside the message text', () => {
    const { lines, logger } = make();
    logger.warn('retry with token=tok-777 and Authorization: Bearer abc.def.ghi');
    logger.error('failed', new Error('bad otp=123456'));
    const all = lines.map((l) => l.line).join('\n');
    for (const secret of ['tok-777', 'abc.def.ghi', '123456']) expect(all).not.toContain(secret);
  });

  it('writes one JSON line per call with level, time, message and context', () => {
    const { lines, logger } = make();
    logger.log('hello', { requestId: 'r-1' });
    logger.warn('careful');
    logger.error('broken');
    expect(lines.map((l) => l.level)).toEqual(['log', 'warn', 'error']);
    const first = JSON.parse(lines[0].line);
    expect(first).toMatchObject({ level: 'log', message: 'hello', context: { requestId: 'r-1' } });
    expect(typeof first.time).toBe('string');
  });

  it('never throws, even when the context cannot be turned into text', () => {
    const { lines, logger } = make();
    const big = { n: BigInt(5) };
    expect(() => logger.log('x', big)).not.toThrow();
    expect(lines).toHaveLength(1);
  });

  it('carries no stack trace of an error', () => {
    const { lines, logger } = make();
    logger.error('failed', new Error('boom'));
    expect(lines[0].line).not.toContain('stack');
    expect(lines[0].line).not.toMatch(/\bat\s.*\(.*:\d+:\d+\)/);
  });
});
