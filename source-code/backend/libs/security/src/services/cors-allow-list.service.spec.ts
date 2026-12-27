/**
 * @file    cors-allow-list.service.spec.ts
 * @module  Security
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-BE-01
 * @tc      TC-PLT01-003-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a request from an origin that is not on the written list is refused; the list holds exact origins only (no star,
 * no path), and an empty list refuses every origin.
 */
import { describe, expect, it } from 'vitest';
import { CorsAllowList } from './cors-allow-list.service.js';

const list = new CorsAllowList(['https://learn.example.test', 'https://admin.example.test:8443']);

describe('CorsAllowList', () => {
  it('allows an origin on the list, exactly', () => {
    expect(list.isAllowed('https://learn.example.test')).toBe(true);
    expect(list.isAllowed('https://admin.example.test:8443')).toBe(true);
  });

  it.each([
    'https://evil.example.test',
    'https://learn.example.test.evil.test',
    'https://evil.test/https://learn.example.test',
    'http://learn.example.test',
    'https://learn.example.test:444',
    'https://LEARN.example.test',
    'https://learn.example.test/',
    'https://learn.example.test ',
    'null',
    '*',
    '',
    'learn.example.test',
  ])('refuses the origin %j', (origin) => {
    expect(list.isAllowed(origin)).toBe(false);
  });

  it('refuses a missing or non-text origin', () => {
    for (const o of [undefined, null, 5, ['https://learn.example.test'], {}]) expect(list.isAllowed(o)).toBe(false);
  });

  it('an empty list refuses everything (closed by default)', () => {
    expect(new CorsAllowList([]).isAllowed('https://learn.example.test')).toBe(false);
  });

  it('refuses a list with a star, a path, a bare host, a bad port or a plain http origin that is not local', () => {
    for (const bad of ['*', 'https://*.example.test', 'https://a.test/path', 'a.test', 'https://a.test:99999', 'http://a.test', 'https://a.test?x=1', 'https://']) {
      expect(() => new CorsAllowList([bad])).toThrow();
    }
  });

  it('allows plain http for a local address only when the local option is on', () => {
    expect(() => new CorsAllowList(['http://localhost:3000'])).toThrow();
    const local = new CorsAllowList(['http://localhost:3000'], { allowLocal: true });
    expect(local.isAllowed('http://localhost:3000')).toBe(true);
    expect(() => new CorsAllowList(['http://example.test'], { allowLocal: true })).toThrow();
  });

  it('reads the list from a setting of comma-separated origins and ignores blanks', () => {
    const fromSetting = CorsAllowList.fromSetting(' https://learn.example.test , ,https://admin.example.test:8443 ');
    expect(fromSetting.isAllowed('https://admin.example.test:8443')).toBe(true);
    expect(CorsAllowList.fromSetting(undefined).isAllowed('https://learn.example.test')).toBe(false);
    expect(CorsAllowList.fromSetting('').isAllowed('https://learn.example.test')).toBe(false);
  });

  it('does not change when the caller changes the array afterwards', () => {
    const origins = ['https://learn.example.test'];
    const l = new CorsAllowList(origins);
    origins.push('https://evil.example.test');
    expect(l.isAllowed('https://evil.example.test')).toBe(false);
  });

  it('gives the CORS options of the server: the origin callback answers from the list, credentials on, no star', () => {
    const o = list.corsOptions();
    expect(o.credentials).toBe(true);
    const answers: unknown[] = [];
    o.origin('https://learn.example.test', (_e, allow) => answers.push(allow));
    o.origin('https://evil.example.test', (_e, allow) => answers.push(allow));
    o.origin(undefined, (_e, allow) => answers.push(allow));
    expect(answers).toEqual([true, false, false]);
    expect(JSON.stringify(o)).not.toContain('*');
  });
});
