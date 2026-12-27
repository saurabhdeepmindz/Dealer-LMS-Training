/**
 * @file    session-cookie.service.spec.ts
 * @module  Security
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-07
 * @tc      TC-PLT01-010-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the session cookie is not readable by page scripts, is sent only over secure transport and is not sent
 * on cross-site requests; the flags come from SecurityConfig and a weaker setting is refused at construction.
 */
import { describe, expect, it } from 'vitest';
import { SessionCookieWriter } from './session-cookie.service.js';

const good = { secure: true, httpOnly: true, sameSite: 'strict' as const };
function response() {
  const headers: Record<string, unknown> = {};
  return { headers, getHeader: (n: string) => headers[n.toLowerCase()], setHeader: (n: string, v: unknown) => { headers[n.toLowerCase()] = v; } };
}
const cookies = (r: ReturnType<typeof response>) => ([] as string[]).concat((r.headers['set-cookie'] as string | string[] | undefined) ?? []);

describe('SessionCookieWriter.write', () => {
  it('sets HttpOnly, Secure, SameSite=Strict, Path=/ and Max-Age from the configured flags', () => {
    const r = response();
    new SessionCookieWriter(good).write(r, 'abc_DEF-123', 900);
    const c = cookies(r)[0]!;
    expect(c).toBe('session=abc_DEF-123; Max-Age=900; Path=/; HttpOnly; Secure; SameSite=Strict');
  });

  it('follows SameSite=Lax when configured', () => {
    const r = response();
    new SessionCookieWriter({ ...good, sameSite: 'lax' }).write(r, 'v', 60);
    expect(cookies(r)[0]).toContain('SameSite=Lax');
  });

  it('keeps cookies already set on the response', () => {
    const r = response();
    r.setHeader('Set-Cookie', 'other=1');
    new SessionCookieWriter(good).write(r, 'v', 60);
    expect(cookies(r)).toHaveLength(2);
    expect(cookies(r)[0]).toBe('other=1');
  });

  it('refuses a value that could break the header (semicolon, space, line break, empty, too long)', () => {
    const w = new SessionCookieWriter(good);
    for (const bad of ['a;b', 'a b', 'a\r\nSet-Cookie: x=1', '', 'x'.repeat(2049), 5 as unknown as string]) expect(() => w.write(response(), bad, 60)).toThrow();
  });

  it('refuses a time that is not a whole number of seconds from 1', () => {
    for (const bad of [0, -1, 1.5, Number.NaN]) expect(() => new SessionCookieWriter(good).write(response(), 'v', bad)).toThrow();
  });
});

describe('SessionCookieWriter.clear', () => {
  it('sets an empty value that ended long ago, with the same flags', () => {
    const r = response();
    new SessionCookieWriter(good).clear(r);
    expect(cookies(r)[0]).toBe('session=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/; HttpOnly; Secure; SameSite=Strict');
  });
});

describe('SessionCookieWriter settings', () => {
  it('refuses flags that weaken the cookie: not http-only, SameSite=None, or not secure', () => {
    expect(() => new SessionCookieWriter({ ...good, httpOnly: false })).toThrow(/http-only/);
    expect(() => new SessionCookieWriter({ ...good, sameSite: 'none' })).toThrow(/same-site/i);
    expect(() => new SessionCookieWriter({ ...good, secure: false })).toThrow(/secure/);
  });

  it('allows a non-secure cookie only when the caller says so on purpose (local development)', () => {
    const r = response();
    new SessionCookieWriter({ ...good, secure: false }, { allowInsecureForLocal: true }).write(r, 'v', 60);
    expect(cookies(r)[0]).not.toContain('Secure');
  });

  it('accepts another cookie name made of plain characters only', () => {
    expect(() => new SessionCookieWriter(good, { name: 'sid' })).not.toThrow();
    expect(() => new SessionCookieWriter(good, { name: 'bad name;' })).toThrow();
  });
});
