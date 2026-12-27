/**
 * @file    security-event-emitter.service.spec.ts
 * @module  Observability
 * @subtask ST-PLT01-013-BE-01
 * @story   US-PLT01-013
 * @tc      TC-PLT01-013-S01
 *
 * In plain words: SecurityEventEmitter writes one structured warning line per failure that the
 * alarm filters count, with no personal value in it.
 */
import { describe, expect, it } from 'vitest';
import { MaskedLogger } from './masked-logger.service.js';
import { SECURITY_EVENT_MARKER, SecurityEventEmitter } from './security-event-emitter.service.js';

const setup = () => {
  const lines: { level: string; line: string }[] = [];
  const logger = new MaskedLogger((level, line) => lines.push({ level, line }));
  return { lines, emitter: new SecurityEventEmitter(logger) };
};

describe('SecurityEventEmitter.emit', () => {
  it('writes one warning line with kind, tenant and route and the marker the alarms count', () => {
    const { lines, emitter } = setup();
    emitter.emit('access_refused', { tenant: 'hero', route: '/v1/learners' });
    expect(lines).toHaveLength(1);
    expect(lines[0].level).toBe('warn');
    const entry = JSON.parse(lines[0].line);
    expect(entry.message).toBe(SECURITY_EVENT_MARKER);
    expect(entry.context).toEqual({ kind: 'access_refused', tenant: 'hero', route: '/v1/learners' });
  });

  it('keeps only kind, tenant and route: any other detail (a personal value) is dropped', () => {
    const { lines, emitter } = setup();
    const detail = { tenant: 'hero', route: '/v1/x', mobileNumber: '+91 98765 43210', password: 'hunter2-secret', email: 'a@b.com' };
    emitter.emit('login_failed', detail as never);
    expect(lines[0].line).not.toContain('98765');
    expect(lines[0].line).not.toContain('hunter2-secret');
    expect(lines[0].line).not.toContain('a@b.com');
  });

  it('drops the query string of the route and bounds its length', () => {
    const { lines, emitter } = setup();
    emitter.emit('rate_limited', { route: `/v1/search?token=abc123&q=x${'y'.repeat(500)}` });
    const route = JSON.parse(lines[0].line).context.route as string;
    expect(route).toBe('/v1/search');
    emitter.emit('rate_limited', { route: '/' + 'a'.repeat(500) });
    expect((JSON.parse(lines[1].line).context.route as string).length).toBeLessThanOrEqual(200);
  });

  it('turns an unsafe kind into "unknown" and missing tenant or route into "none"', () => {
    const { lines, emitter } = setup();
    emitter.emit('bad kind with spaces & password=x');
    const ctx = JSON.parse(lines[0].line).context;
    expect(ctx).toEqual({ kind: 'unknown', tenant: 'none', route: 'none' });
  });

  it('never throws, even when the logger fails', () => {
    const emitter = new SecurityEventEmitter({ warn: () => { throw new Error('sink down'); } });
    expect(() => emitter.emit('breaker_open')).not.toThrow();
  });
});
